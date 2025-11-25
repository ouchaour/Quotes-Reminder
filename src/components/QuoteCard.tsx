import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote } from "../types";

type Props = {
  quote: Quote;
  isFavorite: boolean;
  onPress: () => void;
  colors: any;
  compact?: boolean;
};

export const QuoteCard = ({
  quote,
  isFavorite,
  onPress,
  colors,
  compact = false,
}: Props) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        compact && styles.compactCard,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {isFavorite && (
        <View
          style={[styles.favoriteBadge, { backgroundColor: colors.favorite }]}
        >
          <Ionicons name="heart" size={14} color="#fff" />
        </View>
      )}

      <View style={styles.content}>
        <Text
          style={[
            styles.quoteText,
            { color: colors.text },
            compact && styles.compactText,
          ]}
        >
          "{quote.text}"
        </Text>
        <Text
          style={[
            styles.quoteAuthor,
            { color: colors.subtext },
            compact && styles.compactAuthor,
          ]}
        >
          — {quote.author}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    minHeight: 140,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  compactCard: {
    minHeight: 150,
    padding: 20,
  },
  content: {
    flex: 1,
    paddingTop: 6,
    paddingRight: 6,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  compactText: {
    fontSize: 15,
    lineHeight: 22,
  },
  quoteAuthor: {
    fontSize: 14,
    fontStyle: "italic",
    opacity: 0.9,
  },
  compactAuthor: {
    fontSize: 13,
  },
  favoriteBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },
});
