import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

const initialRegion = {
  latitude: 58.0105,
  longitude: 56.2502,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function Map() {
  const mapRef = useRef<MapView>(null);

  const handleLongPress = () => {
    console.log("long press");
  };

  return (
    <View style={styles.mapContainer}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton={false}
        onLongPress={handleLongPress}
        toolbarEnabled={false}
      ></MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: "100%",
    width: "100%",
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
});
