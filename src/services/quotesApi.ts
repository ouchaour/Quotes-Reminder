import AsyncStorage from "@react-native-async-storage/async-storage";
import { Quote, QuoteCategory } from "../types";

interface QuoteApiResponse {
  q: string;
  a: string;
}

interface CachedData {
  quotes: Quote[];
  timestamp: number;
}

const CACHE_DURATION = 3600000; // 1 hour in milliseconds
const CACHE_KEYS = {
  motivation: "cache_quotes_motivation",
  success: "cache_quotes_success",
  wisdom: "cache_quotes_wisdom",
  inspiration: "cache_quotes_inspiration",
  all: "cache_quotes_all",
  random: "cache_quote_random",
  today: "cache_quote_today",
};

const mapToQuote = (apiQuote: QuoteApiResponse): Quote => ({
  text: apiQuote.q,
  author: apiQuote.a,
});

const CATEGORY_TAGS: Record<QuoteCategory, string> = {
  all: "",
  motivation: "motivational",
  success: "success",
  wisdom: "wisdom",
  inspiration: "inspirational",
};

const getCachedData = async (key: string): Promise<Quote[] | null> => {
  try {
    const cached = await AsyncStorage.getItem(key);
    if (!cached) return null;

    const data: CachedData = JSON.parse(cached);
    const isExpired = Date.now() - data.timestamp > CACHE_DURATION;

    return isExpired ? null : data.quotes;
  } catch {
    return null;
  }
};

const setCachedData = async (key: string, quotes: Quote[]): Promise<void> => {
  try {
    const data: CachedData = {
      quotes,
      timestamp: Date.now(),
    };
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Cache save error:", error);
  }
};

export const quotesApi = {
  fetchByCategory: async (
    category: QuoteCategory,
    limit = 50
  ): Promise<Quote[]> => {
    const cacheKey = CACHE_KEYS[category];

    // Try cache first
    const cached = await getCachedData(cacheKey);
    if (cached) return cached.slice(0, limit);

    // Fetch from API
    try {
      const tag = CATEGORY_TAGS[category];
      const url = tag
        ? `https://zenquotes.io/api/quotes/[${tag}]`
        : `https://zenquotes.io/api/quotes`;

      const response = await fetch(url);
      const data: QuoteApiResponse[] = await response.json();
      const quotes = data.map(mapToQuote);

      await setCachedData(cacheKey, quotes);

      return quotes.slice(0, limit);
    } catch (error) {
      console.error("Error fetching quotes:", error);
      return [];
    }
  },

  fetchRandom: async (): Promise<Quote | null> => {
    const cacheKey = CACHE_KEYS.random;

    const cached = await getCachedData(cacheKey);
    if (cached && cached.length > 0) {
      return cached[0];
    }

    try {
      const response = await fetch("https://zenquotes.io/api/random");
      const data: QuoteApiResponse[] = await response.json();

      if (data[0]) {
        const quote = mapToQuote(data[0]);
        await setCachedData(cacheKey, [quote]);
        return quote;
      }

      return null;
    } catch (error) {
      console.error("Error fetching random quote:", error);
      return null;
    }
  },

  fetchQuoteOfDay: async (): Promise<Quote | null> => {
    const cacheKey = CACHE_KEYS.today;

    try {
      const cached = await AsyncStorage.getItem(cacheKey);
      if (cached) {
        const data: CachedData = JSON.parse(cached);
        const isToday =
          new Date().toDateString() === new Date(data.timestamp).toDateString();
        if (isToday && data.quotes.length > 0) {
          return data.quotes[0];
        }
      }
    } catch {}

    try {
      const response = await fetch("https://zenquotes.io/api/today");
      const data: QuoteApiResponse[] = await response.json();

      if (data[0]) {
        const quote = mapToQuote(data[0]);
        await setCachedData(cacheKey, [quote]);
        return quote;
      }

      return null;
    } catch (error) {
      console.error("Error fetching quote of day:", error);
      return null;
    }
  },

  clearCache: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove(Object.values(CACHE_KEYS));
    } catch (error) {
      console.error("Error clearing cache:", error);
    }
  },
};
