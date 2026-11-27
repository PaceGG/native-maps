import {
  createImage,
  createMarker,
  deleteImage as deleteImageDb,
  deleteMarker as deleteMarkerDb,
  selectMarkerById,
  selectMarkerImages,
  selectMarkers,
} from "@/database/operations";
import { initDatabase } from "@/database/schema";
import { DatabaseContextType, Marker } from "@/types";
import * as SQLite from "expo-sqlite";
import React, { createContext, useContext, useEffect, useState } from "react";

const DatabaseContext = createContext<DatabaseContextType | undefined>(
  undefined,
);

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let databaseInstance: SQLite.SQLiteDatabase | null = null;

    const setup = async () => {
      try {
        setIsLoading(true);
        databaseInstance = await initDatabase();
        setDb(databaseInstance);

        const initialMarkers = await selectMarkers(databaseInstance);
        setMarkers(initialMarkers);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Ошибка инициализации БД"),
        );
      } finally {
        setIsLoading(false);
      }
    };

    setup();

    return () => {
      if (databaseInstance) {
        databaseInstance.closeAsync();
      }
    };
  }, []);

  const ensureDb = (): SQLite.SQLiteDatabase => {
    if (!db) {
      throw new Error("База данных еще не инициализирована");
    }
    return db;
  };

  const getMarkers = async () => {
    try {
      setError(null);
      const data = await selectMarkers(ensureDb());
      setMarkers(data);
      return data;
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка загрузки маркеров");
      setError(dbError);
      throw dbError;
    }
  };

  const addMarker = async (latitude: number, longitude: number) => {
    try {
      setError(null);
      const newId = await createMarker(ensureDb(), latitude, longitude);
      await getMarkers();
      return newId;
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка создания маркера");
      setError(dbError);
      throw dbError;
    }
  };

  const deleteMarker = async (id: number) => {
    try {
      setError(null);
      await deleteMarkerDb(ensureDb(), id);
      await getMarkers();
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка удаления маркера");
      setError(dbError);
      throw dbError;
    }
  };

  const addImage = async (markerId: number, uri: string) => {
    try {
      setError(null);
      const permanentUri = await createImage(ensureDb(), markerId, uri);
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка добавления фото");
      setError(dbError);
      throw dbError;
    }
  };

  const deleteImage = async (id: number) => {
    try {
      setError(null);
      await deleteImageDb(ensureDb(), id);
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка удаления фото");
      setError(dbError);
      throw dbError;
    }
  };

  const getMarkerImages = async (markerId: number) => {
    try {
      setError(null);
      return await selectMarkerImages(ensureDb(), markerId);
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка получения фото маркера");
      setError(dbError);
      throw dbError;
    }
  };

  const getMarker = async (id: number): Promise<Marker | null> => {
    try {
      setError(null);
      return await selectMarkerById(ensureDb(), id);
    } catch (err) {
      const dbError =
        err instanceof Error ? err : new Error("Ошибка получения маркера");
      setError(dbError);
      throw dbError;
    }
  };

  return (
    <DatabaseContext.Provider
      value={{
        markers,
        addMarker,
        deleteMarker,
        getMarkers,
        addImage,
        deleteImage,
        getMarkerImages,
        getMarker,
        isLoading,
        error,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error(
      "useDatabase должен использоваться внутри DatabaseProvider",
    );
  }
  return context;
};
