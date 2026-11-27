import { Marker, MarkerImage } from "@/types";
import * as FileSystem from "expo-file-system/legacy";
import * as SQLite from "expo-sqlite";

export const createMarker = async (
  db: SQLite.SQLiteDatabase,
  latitude: number,
  longitude: number,
) => {
  const result = await db.runAsync(
    "INSERT INTO markers (latitude, longitude) VALUES (?, ?);",
    [latitude, longitude],
  );
  return result.lastInsertRowId;
};

export const selectMarkers = async (db: SQLite.SQLiteDatabase) => {
  return await db.getAllAsync<Marker>("SELECT * FROM markers;");
};

export const selectMarkerById = async (
  db: SQLite.SQLiteDatabase,
  id: number,
): Promise<Marker | null> => {
  return await db.getFirstAsync<Marker>("SELECT * FROM markers WHERE id = ?;", [
    id,
  ]);
};

export const deleteMarker = async (db: SQLite.SQLiteDatabase, id: number) => {
  const images = await selectMarkerImages(db, id);

  await db.withTransactionAsync(async () => {
    await db.runAsync("DELETE FROM markers WHERE id = ?;", [id]);
  });

  await Promise.all(
    images.map((img) => FileSystem.deleteAsync(img.uri, { idempotent: true })),
  );
};

export const createImage = async (
  db: SQLite.SQLiteDatabase,
  markerId: number,
  sourceUri: string,
) => {
  const fileName = `${markerId}_${Date.now()}.jpg`;
  const permanentUri = `${FileSystem.documentDirectory}${fileName}`;

  await FileSystem.copyAsync({
    from: sourceUri,
    to: permanentUri,
  });

  await db.runAsync(
    "INSERT INTO marker_images (marker_id, uri) VALUES (?, ?);",
    [markerId, permanentUri],
  );

  return permanentUri;
};

export const selectMarkerImages = async (
  db: SQLite.SQLiteDatabase,
  markerId: number,
) => {
  return await db.getAllAsync<MarkerImage>(
    "SELECT * FROM marker_images WHERE marker_id = ? ORDER BY created_at DESC;",
    markerId,
  );
};

export const deleteImage = async (
  db: SQLite.SQLiteDatabase,
  imageId: number,
) => {
  const image = await db.getFirstAsync<MarkerImage>(
    "SELECT * FROM marker_images WHERE id = ?;",
    [imageId],
  );

  await db.runAsync("DELETE FROM marker_images WHERE id = ?;", [imageId]);

  if (image?.uri) {
    await FileSystem.deleteAsync(image.uri, { idempotent: true });
  }
};
