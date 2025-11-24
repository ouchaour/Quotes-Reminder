import { useState, useEffect } from "react";
import { Alert, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Reminder, DAYS } from "../types";
import { quotes } from "../data/quotes";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const useReminders = (selectedCategory: string) => {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    (async () => {
      await registerForPushNotifications();
      await loadReminders();
    })();
  }, []);

  const registerForPushNotifications = async () => {
    try {
      if (!Device.isDevice) return;
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        Alert.alert(
          "Notifications disabled",
          "Please enable notifications in system settings for reminders to work."
        );
      }
    } catch (err) {
      console.error("registerForPushNotifications error:", err);
    }
  };

  const loadReminders = async () => {
    try {
      const stored = await AsyncStorage.getItem("reminders");
      if (stored) setReminders(JSON.parse(stored));
    } catch (err) {
      console.error("loadReminders error:", err);
    }
  };

  const saveReminders = async (list: Reminder[]) => {
    try {
      await AsyncStorage.setItem("reminders", JSON.stringify(list));
      setReminders(list);
    } catch (err) {
      console.error("saveReminders error:", err);
    }
  };

  const dayToWeekdayNumber = (day: string) => {
    const idx = DAYS.indexOf(day);
    if (idx === -1) return null;
    return ((idx + 1) % 7) + 1;
  };

  const scheduleNotification = async (
    day: string,
    time: string
  ): Promise<string | null> => {
    try {
      const weekday = dayToWeekdayNumber(day);
      if (!weekday) throw new Error("Invalid day: " + day);

      const [hour, minute] = time.split(":").map(Number);
      if (isNaN(hour) || isNaN(minute))
        throw new Error("Invalid time: " + time);

      const categoryQuotes =
        quotes[selectedCategory as keyof typeof quotes] || quotes.all;
      const randomQuote =
        categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "Default",
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Daily Quote",
          body: randomQuote?.text ?? "Here's your quote",
          data: { author: randomQuote?.author ?? "" },
        },
        trigger: {
          weekday,
          hour,
          minute,
          repeats: true,
        } as any,
      });

      return id;
    } catch (err) {
      return null;
    }
  };

  const addReminder = async (day: string, time: string) => {
    try {
      if (reminders.some((r) => r.day === day && r.time === time)) {
        Alert.alert(
          "Duplicate",
          "A reminder already exists for this day/time."
        );
        return false;
      }

      const notificationId = await scheduleNotification(day, time);
      if (!notificationId) {
        Alert.alert(
          "Failed",
          "Could not schedule notification. Check permissions or device."
        );
        return false;
      }

      const newReminder: Reminder = {
        id: Date.now().toString(),
        day,
        time,
        notificationId,
      };
      await saveReminders([...reminders, newReminder]);
      return true;
    } catch (err) {
      console.error("addReminder error:", err);
      return false;
    }
  };

  const updateReminder = async (id: string, day: string, time: string) => {
    try {
      const r = reminders.find((x) => x.id === id);
      if (!r) return false;

      if (r.notificationId) {
        try {
          await Notifications.cancelScheduledNotificationAsync(
            r.notificationId
          );
        } catch (err) {
          console.warn("Failed to cancel old notification:", err);
        }
      }

      const notificationId = await scheduleNotification(day, time);
      if (!notificationId) {
        Alert.alert("Failed", "Could not schedule new notification.");
        return false;
      }

      const updated = reminders.map((x) =>
        x.id === id ? { ...x, day, time, notificationId } : x
      );
      await saveReminders(updated);
      return true;
    } catch (err) {
      console.error("updateReminder error:", err);
      return false;
    }
  };

  const deleteReminder = async (reminder: Reminder) => {
    try {
      if (reminder.notificationId) {
        await Notifications.cancelScheduledNotificationAsync(
          reminder.notificationId
        );
      }
      await saveReminders(reminders.filter((r) => r.id !== reminder.id));
    } catch (err) {
      console.error("deleteReminder error:", err);
    }
  };

  return {
    reminders,
    addReminder,
    updateReminder,
    deleteReminder,
  };
};
