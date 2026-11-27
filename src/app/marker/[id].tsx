import { Button } from "@/components/Button";
import ImagesList from "@/components/ImagesList";
import { useDatabase } from "@/contexts/DatabaseContext";
import { Marker, MarkerImage } from "@/types";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

export default function MarkerDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    getMarker,
    deleteMarker,
    addImage,
    getMarkerImages: getImages,
    deleteImage,
  } = useDatabase();
  const [marker, setMarker] = useState<Marker | null>(null);
  const [imagesUri, setImagesUri] = useState<string[]>([]);
  const [images, setImages] = useState<MarkerImage[]>([]);

  const fetch = async () => {
    const currentMarker = await getMarker(+id);
    setMarker(currentMarker);
    const currentImages = await getImages(+id);
    const currentImagesUri = currentImages.map((img) => img.uri);
    setImages(currentImages);
    setImagesUri(currentImagesUri || []);
  };
  useEffect(() => {
    fetch();
  }, [id]);

  const handleDeletePress = async () => {
    await deleteMarker(+id);
    router.navigate("/");
  };

  const handleAddImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled) {
        const tempUri = result.assets[0].uri;
        await addImage(+id, tempUri);
        await fetch();
      }
    } catch (error) {
      console.error("Ошибка при выборе/сохранении изображения:", error);
      Alert.alert("Ошибка", "Не удалось загрузить изображение");
    }
  };

  const handleDeleteImage = async (uri: string) => {
    try {
      const imageOnDelete = images.find((img) => img.uri === uri);
      if (!imageOnDelete) return;
      await deleteImage(imageOnDelete.id);
      await fetch();
    } catch (e) {
      Alert.alert("Ошибка", "Не удалось удалить изображение");
      console.error(e);
    }
  };

  return (
    <>
      <StatusBar style="dark" />
      <View style={styles.container}>
        {marker && (
          <>
            <Text>
              Координаты: {marker.latitude.toFixed(6)},{" "}
              {marker.longitude.toFixed(6)}
            </Text>
            <Button
              title="Удалить маркер"
              onPress={handleDeletePress}
              color="#fd4d4d"
            />
            <Button title="Добавить картинку" onPress={handleAddImage} />
            <ImagesList
              images={imagesUri}
              markerId={id}
              handleImageDeleted={handleDeleteImage}
            />
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 15,
    margin: 20,
  },
});
