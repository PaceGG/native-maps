import { Marker } from "@/types";
import Location from "expo-location";
import { notificationManager } from "./notifications";

const PROXIMITY_THRESHOLD = 100;

const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const EARTH_RADIUS = 6_371_000;

  const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

  const φ1 = toRadians(lat1);
  const φ2 = toRadians(lat2);
  const Δφ = toRadians(lat2 - lat1);
  const Δλ = toRadians(lon2 - lon1);

  const sinΔφ = Math.sin(Δφ / 2);
  const sinΔλ = Math.sin(Δλ / 2);

  const a = sinΔφ * sinΔφ + Math.cos(φ1) * Math.cos(φ2) * sinΔλ * sinΔλ;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS * c;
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
