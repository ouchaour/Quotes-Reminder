import { TextStyle } from "react-native";

const FONT_FAMILY = "Inter";

export const fonts = {
  regular: `${FONT_FAMILY}_400Regular`,
  medium: `${FONT_FAMILY}_500Medium`,
  semiBold: `${FONT_FAMILY}_600SemiBold`,
  bold: `${FONT_FAMILY}_700Bold`,
  extraBold: `${FONT_FAMILY}_800ExtraBold`,
};

export const typography: Record<string, TextStyle> = {
  // Headings
  h1: {
    fontFamily: fonts.extraBold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },

  // Body
  bodyLarge: {
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 26,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodySmall: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
  },

  // Labels & buttons
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  labelSmall: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  button: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },

  // Quotes
  quote: {
    fontFamily: fonts.medium,
    fontSize: 19,
    lineHeight: 30,
    letterSpacing: 0.2,
  },
  quoteSmall: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  quoteAuthor: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    fontStyle: "italic",
  },

  // Caption
  caption: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
  },

  // Navigation
  navLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    lineHeight: 14,
  },

  // Numbers (for time pickers, counters, etc.)
  number: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 34,
  },
};
