import { Marker } from "@/types";
import Location from "expo-location";
import { notificationManager } from "./notifications";

const PROXIMITY_THRESHOLD = 100;

export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const earthRadius = 6371000;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
};

export const checkProximity = (
  userLocation: Location.LocationObject,
  markers: Marker[],
) => {
  markers.forEach((marker) => {
    const distance = calculateDistance(
      userLocation.coords.latitude,
      userLocation.coords.longitude,
      marker.latitude,
      marker.longitude,
    );

    if (distance <= PROXIMITY_THRESHOLD) {
      notificationManager.showNotification(marker);
    } else {
      notificationManager.removeNotification(marker.id);
    }
  });
};
