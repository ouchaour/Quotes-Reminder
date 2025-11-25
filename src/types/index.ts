export type Theme = "dark" | "light";
export type Screen = "home" | "favorites" | "reminders" | "settings";
export type QuoteCategory =
  | "all"
  | "motivation"
  | "success"
  | "wisdom"
  | "inspiration";

export type Quote = {
  text: string;
  author: string;
};

export type Reminder = {
  id: string;
  day: string;
  time: string;
  notificationId?: string;
};

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
