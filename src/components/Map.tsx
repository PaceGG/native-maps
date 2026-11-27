import { useDatabase } from "@/contexts/DatabaseContext";
import { Marker } from "@/types";
import { router } from "expo-router";
import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, {
  LongPressEvent,
  Marker as MarkerComponent,
} from "react-native-maps";

const initialRegion = {
  latitude: 58.0105,
  longitude: 56.2502,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function Map() {
  const mapRef = useRef<MapView>(null);
  const { markers, addMarker } = useDatabase();

  const handleLongPress = async (event: LongPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    await addMarker(latitude, longitude);
  };

  const handleMarkerPress = (marker: Marker) => {
    router.push({ pathname: "/marker/[id]", params: { id: marker.id } });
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
      >
        {markers.map((marker) => {
          const { id, ...coordinate } = marker;
          return (
            <MarkerComponent
              key={marker.id}
              coordinate={coordinate}
              onPress={() => handleMarkerPress(marker)}
            />
          );
        })}
      </MapView>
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
