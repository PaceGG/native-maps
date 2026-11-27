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

const rem = (value: number) => value * 16;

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
        columnWrapperStyle={{ gap: rem(0.5) }}
        contentContainerStyle={{ gap: rem(0.5) }}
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
    gap: rem(0.5),
  },
  imageContainer: {
    width: "31.9%",
    position: "relative",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: rem(1),
  },
  imageSelected: {
    borderWidth: rem(0.25),
    borderColor: colors.error,
  },
  deleteButton: {
    position: "absolute",
    top: rem(0.5),
    right: rem(0.5),
    backgroundColor: colors.error,
    width: rem(2),
    height: rem(2),
    borderRadius: rem(1),
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: colors.foreground,
    fontSize: rem(1.25),
    lineHeight: rem(1.5),
  },
});
