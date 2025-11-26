import { Quote, QuoteCategory } from "../types";

interface QuoteApiResponse {
  q: string;
  a: string;
  c?: string;
  h?: string;
}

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

export const quotesApi = {
  fetchByCategory: async (
    category: QuoteCategory,
    limit = 10
  ): Promise<Quote[]> => {
    try {
      const tag = CATEGORY_TAGS[category];
      const url = tag
        ? `https://zenquotes.io/api/quotes/[${tag}]`
        : `https://zenquotes.io/api/quotes`;

      const response = await fetch(url);
      const data: QuoteApiResponse[] = await response.json();

      return data.slice(0, limit).map(mapToQuote);
    } catch (error) {
      console.error("Error fetching quotes:", error);
      return [];
    }
  },

  fetchRandom: async (): Promise<Quote | null> => {
    try {
      const response = await fetch("https://zenquotes.io/api/random");
      const data: QuoteApiResponse[] = await response.json();

      return data[0] ? mapToQuote(data[0]) : null;
    } catch (error) {
      console.error("Error fetching random quote:", error);
      return null;
    }
  },

  fetchQuoteOfDay: async (): Promise<Quote | null> => {
    try {
      const response = await fetch("https://zenquotes.io/api/today");
      const data: QuoteApiResponse[] = await response.json();

      return data[0] ? mapToQuote(data[0]) : null;
    } catch (error) {
      console.error("Error fetching quote of day:", error);
      return null;
    }
  },
};
