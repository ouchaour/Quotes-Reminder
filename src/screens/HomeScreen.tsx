import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Quote } from "../types";

type Props = {
  currentQuote: Quote;
  onRefresh: () => void;
  colors: any;
};

export const HomeScreen = ({ currentQuote, onRefresh, colors }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          💭 Daily Inspiration
        </Text>
      </View>

      <View style={styles.quoteContainer}>
        <TouchableOpacity
          style={[
            styles.quoteCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          onPress={onRefresh}
          activeOpacity={0.8}
        >
          <Text style={[styles.quoteText, { color: colors.text }]}>
            "{currentQuote.text}"
          </Text>
          <Text style={[styles.quoteAuthor, { color: colors.subtext }]}>
            — {currentQuote.author}
          </Text>
          <View
            style={[styles.refreshButton, { backgroundColor: colors.accent }]}
          >
            <Text style={styles.refreshText}>Tap for new quote</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  quoteContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  quoteCard: {
    padding: 32,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
  },
  quoteText: {
    fontSize: 22,
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 20,
  },
  quoteAuthor: {
    fontSize: 16,
    fontStyle: "italic",
    marginBottom: 24,
  },
  refreshButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  refreshText: {
    color: "#fff",
    fontWeight: "600",
  },
});
