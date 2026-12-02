import { useDatabase } from "@/contexts/DatabaseContext";
import { checkProximity } from "@/services/proximity";
import { Marker } from "@/types";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useCallback, useEffect, useRef } from "react";
import { Alert, StyleSheet, View } from "react-native";
import MapView, {
  LongPressEvent,
  Marker as MarkerComponent,
  Region,
} from "react-native-maps";

const initialRegion: Region = {
  latitude: 58.0105,
  longitude: 56.2502,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function Map() {
  const mapRef = useRef<MapView>(null);
  const locationSubscription = useRef<Location.LocationSubscription | null>(
    null,
  );

  const { markers, addMarker } = useDatabase();

  const handleLongPress = async (event: LongPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    await addMarker(latitude, longitude);
  };

  const handleMarkerPress = (marker: Marker) => {
    router.push({ pathname: "/marker/[id]", params: { id: marker.id } });
  };

  const moveToUserLocation = useCallback(
    (location: Location.LocationObject) => {
      mapRef.current?.animateToRegion(
        {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000,
      );
    },
    [],
  );

  useEffect(() => {
    let isMounted = true;

    const startLocationTracking = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          Alert.alert(
            "Доступ к местоположению",
            "Разрешите доступ к геолокации для отслеживания приближения к меткам.",
          );
          return;
        }

        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        if (!isMounted) return;

        moveToUserLocation(currentLocation);
        checkProximity(currentLocation, markers);

        const subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.Balanced,
            timeInterval: 5000,
            distanceInterval: 5,
          },
          (location) => {
            if (!isMounted) return;

            checkProximity(location, markers);
          },
        );

        if (!isMounted) {
          subscription.remove();
          return;
        }

        locationSubscription.current = subscription;
      } catch (error) {
        console.error("Ошибка отслеживания местоположения:", error);
      }
    };

    startLocationTracking();

    return () => {
      isMounted = false;
      locationSubscription.current?.remove();
      locationSubscription.current = null;
    };
  }, [moveToUserLocation, markers]);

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
