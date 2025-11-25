import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Quote } from "../types";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Quote[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const stored = await AsyncStorage.getItem("favorites");
    if (stored) setFavorites(JSON.parse(stored));
  };

  const saveFavorites = async (newFavorites: Quote[]) => {
    await AsyncStorage.setItem("favorites", JSON.stringify(newFavorites));
    setFavorites(newFavorites);
  };

  const toggleFavorite = async (quote: Quote) => {
    const isFavorite = favorites.some(
      (fav) => fav.text === quote.text && fav.author === quote.author
    );

    if (isFavorite) {
      await saveFavorites(
        favorites.filter(
          (fav) => !(fav.text === quote.text && fav.author === quote.author)
        )
      );
    } else {
      await saveFavorites([...favorites, quote]);
    }
  };

  const isFavorite = (quote: Quote) => {
    return favorites.some(
      (fav) => fav.text === quote.text && fav.author === quote.author
    );
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};
