import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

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

  const data = images.map((uri) => ({ type: "image" as const, uri }));

  const handleImagePress = (itemUri: string) => {
    setSelectedImageUri(selectedImageUri === itemUri ? null : itemUri);
  };

  const handleDeletePress = (itemUri: string) => {
    handleImageDeleted(itemUri);
    setSelectedImageUri(null);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        numColumns={3}
        keyExtractor={(_, i) => String(i)}
        columnWrapperStyle={{ gap: 8 }}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.imageContainer}
            onPress={() => handleImagePress(item.uri)}
          >
            <Image
              source={{ uri: item.uri }}
              style={[
                styles.image,
                selectedImageUri === item.uri && styles.imageSelected,
              ]}
            />

            {selectedImageUri === item.uri && (
              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDeletePress(item.uri)}
              >
                <Text style={styles.deleteButtonText}>×</Text>
              </Pressable>
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    gap: 8,
  },
  imageContainer: {
    width: "31.9%",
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
