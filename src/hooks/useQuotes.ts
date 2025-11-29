import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QuoteCategory, Quote } from "../types";
import { quotesApi } from "../services/quotesApi";

export const useQuotes = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<QuoteCategory>("all");
  const [currentQuote, setCurrentQuote] = useState<Quote>({
    text: "Loading...",
    author: "",
  });
  const [categoryQuotes, setCategoryQuotes] = useState<
    Record<QuoteCategory, Quote[]>
  >({
    all: [],
    motivation: [],
    success: [],
    wisdom: [],
    inspiration: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCategory();
    loadQuoteOfDay();
    loadAllCategories();
  }, []);

  const loadCategory = async () => {
    const savedCategory = await AsyncStorage.getItem("category");
    if (savedCategory) setSelectedCategory(savedCategory as QuoteCategory);
  };

  const saveCategory = async (category: QuoteCategory) => {
    await AsyncStorage.setItem("category", category);
    setSelectedCategory(category);
  };

  const loadQuoteOfDay = async () => {
    const quote = await quotesApi.fetchQuoteOfDay();
    if (quote) setCurrentQuote(quote);
  };

  const loadAllCategories = async () => {
    setLoading(true);
    const categories: QuoteCategory[] = [
      "motivation",
      "success",
      "wisdom",
      "inspiration",
    ];
    const results: Record<QuoteCategory, Quote[]> = {
      all: [],
      motivation: [],
      success: [],
      wisdom: [],
      inspiration: [],
    };

    for (const category of categories) {
      const quotes = await quotesApi.fetchByCategory(category, 50);
      results[category] = quotes;
      results.all.push(...quotes);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    setCategoryQuotes(results);
    setLoading(false);
  };

  const loadRandomQuote = async () => {
    const quote = await quotesApi.fetchRandom();
    if (quote) setCurrentQuote(quote);
  };

  const getQuotesByCategory = (category: QuoteCategory) =>
    categoryQuotes[category];

  const clearCache = async () => {
    await quotesApi.clearCache();
    await loadAllCategories();
  };

  return {
    selectedCategory,
    setCategory: saveCategory,
    currentQuote,
    refreshQuote: loadRandomQuote,
    categoryQuotes,
    getQuotesByCategory,
    loading,
    refreshCategories: loadAllCategories,
    clearCache,
  };
};
