import * as Location from "expo-location";

export interface Marker {
  id: number;
  latitude: number;
  longitude: number;
}

export interface MarkerImage {
  id: number;
  markerId: number;
  uri: string;
  createdAt: string;
}

export interface DatabaseContextType {
  markers: Marker[];
  // Операции с базой данных
  addMarker: (latitude: number, longitude: number) => Promise<number>;
  deleteMarker: (id: number) => Promise<void>;
  getMarkers: () => Promise<Marker[]>;
  getMarker: (id: number) => Promise<Marker | null>;
  addImage: (markerId: number, uri: string) => Promise<void>;
  deleteImage: (id: number) => Promise<void>;
  getMarkerImages: (markerId: number) => Promise<MarkerImage[]>;

  // Статусы
  isLoading: boolean;
  error: Error | null;
}

export interface LocationConfig {
  accuracy: Location.Accuracy;
  timeInterval: number; // Как часто обновлять местоположение (мс)
  distanceInterval: number; // Минимальное расстояние (в метрах) между обновлениями
}

export interface LocationState {
  location: Location.LocationObject | null;
  errorMsg: string | null;
}
