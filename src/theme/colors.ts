import { Theme } from "../types";

export type ColorPalette = {
  bg: string;
  bgAlt: string;
  card: string;
  cardAlt: string;
  cardGlass: string;
  favorite: string;
  border: string;
  borderLight: string;
  text: string;
  textInverse: string;
  subtext: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  yellow: string;
  close: string;
  success: string;
  warning: string;
  gradientStart: string;
  gradientEnd: string;
  gradientAccentStart: string;
  gradientAccentEnd: string;
  shimmer: string;
  overlay: string;
  navBg: string;
  shadow: string;
  categoryMotivation: string;
  categorySuccess: string;
  categoryWisdom: string;
  categoryInspiration: string;
};

export const getColors = (theme: Theme): ColorPalette => {
  return theme === "dark"
    ? {
        bg: "#0a0a1a",
        bgAlt: "#0f0f22",
        card: "#161630",
        cardAlt: "#1c1c3a",
        cardGlass: "rgba(22, 22, 48, 0.75)",
        favorite: "#ef4444",
        border: "rgba(99, 102, 241, 0.15)",
        borderLight: "rgba(99, 102, 241, 0.08)",
        text: "#f0f0ff",
        textInverse: "#0a0a1a",
        subtext: "#7b7ba0",
        accent: "#818cf8",
        accentLight: "rgba(129, 140, 248, 0.15)",
        accentDark: "#6366f1",
        yellow: "#fbbf24",
        close: "#ef4444",
        success: "#34d399",
        warning: "#fb923c",
        gradientStart: "#6366f1",
        gradientEnd: "#a78bfa",
        gradientAccentStart: "#818cf8",
        gradientAccentEnd: "#c084fc",
        shimmer: "rgba(129, 140, 248, 0.08)",
        overlay: "rgba(0, 0, 0, 0.65)",
        navBg: "rgba(10, 10, 26, 0.92)",
        shadow: "rgba(0, 0, 0, 0.5)",
        categoryMotivation: "#f97316",
        categorySuccess: "#22c55e",
        categoryWisdom: "#3b82f6",
        categoryInspiration: "#a855f7",
      }
    : {
        bg: "#f8f7ff",
        bgAlt: "#f0eeff",
        card: "#ffffff",
        cardAlt: "#f5f3ff",
        cardGlass: "rgba(255, 255, 255, 0.8)",
        favorite: "#ef4444",
        border: "rgba(99, 102, 241, 0.12)",
        borderLight: "rgba(99, 102, 241, 0.06)",
        text: "#1e1b4b",
        textInverse: "#f0f0ff",
        subtext: "#6b7280",
        accent: "#6366f1",
        accentLight: "rgba(99, 102, 241, 0.08)",
        accentDark: "#4f46e5",
        yellow: "#f59e0b",
        close: "#ef4444",
        success: "#10b981",
        warning: "#f97316",
        gradientStart: "#6366f1",
        gradientEnd: "#8b5cf6",
        gradientAccentStart: "#6366f1",
        gradientAccentEnd: "#a78bfa",
        shimmer: "rgba(99, 102, 241, 0.06)",
        overlay: "rgba(0, 0, 0, 0.45)",
        navBg: "rgba(248, 247, 255, 0.92)",
        shadow: "rgba(99, 102, 241, 0.1)",
        categoryMotivation: "#ea580c",
        categorySuccess: "#16a34a",
        categoryWisdom: "#2563eb",
        categoryInspiration: "#9333ea",
      };
};

export const getCategoryColor = (
  category: string,
  colors: ColorPalette
): string => {
  switch (category) {
    case "motivation":
      return colors.categoryMotivation;
    case "success":
      return colors.categorySuccess;
    case "wisdom":
      return colors.categoryWisdom;
    case "inspiration":
      return colors.categoryInspiration;
    default:
      return colors.accent;
  }
};
