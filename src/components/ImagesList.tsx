import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";

const colors = {
  foreground: "#000000",
  error: "#ff0000",
};

interface ImagesListProps {
  markerId: string;
  images: string[]; // uri
  handleImageDeleted: (imageUri: string) => void;
}

export default function ImagesList({
  markerId,
  images,
  handleImageDeleted,
}: ImagesListProps) {
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);

  const handleImagePress = (itemUri: string) => {
    setSelectedImageUri(selectedImageUri === itemUri ? null : itemUri);
  };

  const handleDeletePress = (itemUri: string) => {
    handleImageDeleted(itemUri);
    setSelectedImageUri(null);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {images.map((uri) => (
        <Pressable
          key={uri}
          style={styles.imageContainer}
          onPress={() => handleImagePress(uri)}
        >
          <Image
            source={{ uri }}
            style={[
              styles.image,
              selectedImageUri === uri && styles.imageSelected,
            ]}
          />

          {selectedImageUri === uri && (
            <Pressable
              style={styles.deleteButton}
              onPress={() => handleDeletePress(uri)}
            >
              <Text style={styles.deleteButtonText}>×</Text>
            </Pressable>
          )}
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    width: "100%",
    height: "70%",
  },
  container: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingBottom: 8,
  },
  imageContainer: {
    width: "31.7%",
    position: "relative",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 16,
  },
  imageSelected: {
    borderWidth: 4,
    borderColor: colors.error,
  },
  deleteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: colors.error,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: colors.foreground,
    fontSize: 20,
    lineHeight: 24,
  },
});
