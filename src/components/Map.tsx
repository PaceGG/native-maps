import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { LongPressEvent, Marker } from "react-native-maps";

const initialRegion = {
  latitude: 58.0105,
  longitude: 56.2502,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export interface Marker {
  id: string;
  latitude: number;
  longitude: number;
}

export default function Map() {
  const mapRef = useRef<MapView>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);

  const handleLongPress = (event: LongPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    const newMarker = {
      id: `${Date.now()}`,
      latitude,
      longitude,
    };
    setMarkers((prev) => [...prev, newMarker]);
  };

  const handleMarkerPress = (marker: Marker) => {
    console.log("marker press");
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
            <Marker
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
