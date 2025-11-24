import { Theme } from "../types";

export const getColors = (theme: Theme) => {
  return theme === "dark"
    ? {
        bg: "#0f0f1e",
        card: "#1a1a2e",
        border: "#2a2a3e",
        text: "#fff",
        subtext: "#8b8b9a",
        accent: "#6366f1",
      }
    : {
        bg: "#f5f5f5",
        card: "#fff",
        border: "#e0e0e0",
        text: "#1a1a1a",
        subtext: "#666",
        accent: "#6366f1",
      };
};
