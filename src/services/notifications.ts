import { Marker } from "@/types";
import * as Notifications from "expo-notifications";

interface ActiveNotification {
  markerId: number;
  notificationId: string;
  timestamp: number;
}

class NotificationManager {
  private activeNotifications: Map<number, ActiveNotification>;

  constructor() {
    this.activeNotifications = new Map();
  }

  async showNotification(marker: Marker): Promise<void> {
    if (this.activeNotifications.has(marker.id)) {
      return; // Предотвращаем дубликаты
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Вы рядом с меткой!",
        body: `Вы находитесь рядом с сохранённой точкой.`,
      },
      trigger: null, // Уведомление отправляется сразу
    });

    this.activeNotifications.set(marker.id, {
      markerId: marker.id,
      notificationId,
      timestamp: Date.now(),
    });
  }

  async removeNotification(markerId: number): Promise<void> {
    const notification = this.activeNotifications.get(markerId);
    if (notification) {
      await Notifications.cancelScheduledNotificationAsync(
        notification.notificationId,
      );
      this.activeNotifications.delete(markerId);
    }
  }
}

export const notificationManager = new NotificationManager();
