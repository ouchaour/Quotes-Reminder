import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QuoteCategory, Quote } from "../types";
import { quotes } from "../data/quotes";

export const useQuotes = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<QuoteCategory>("all");
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes.all[0]);

  useEffect(() => {
    loadCategory();
  }, []);

  useEffect(() => {
    loadRandomQuote();
  }, [selectedCategory]);

  const loadCategory = async () => {
    const savedCategory = await AsyncStorage.getItem("category");
    if (savedCategory) setSelectedCategory(savedCategory as QuoteCategory);
  };

  const saveCategory = async (category: QuoteCategory) => {
    await AsyncStorage.setItem("category", category);
    setSelectedCategory(category);
  };

  const loadRandomQuote = () => {
    const categoryQuotes = quotes[selectedCategory];
    const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
    setCurrentQuote(categoryQuotes[randomIndex]);
  };

  return {
    selectedCategory,
    setCategory: saveCategory,
    currentQuote,
    refreshQuote: loadRandomQuote,
  };
};
