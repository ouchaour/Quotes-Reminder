import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Theme } from "../types";
import { getColors, ColorPalette } from "../theme/colors";

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const savedTheme = await AsyncStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme as Theme);
  };

  const saveTheme = async (newTheme: Theme) => {
    await AsyncStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  };

  return {
    theme,
    setTheme: saveTheme,
    colors: getColors(theme),
  };
};
