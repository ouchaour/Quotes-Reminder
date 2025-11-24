import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Quote } from "../types";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  currentQuote: Quote;
  onRefresh: () => void;
  colors: any;
};

export const HomeScreen = ({ currentQuote, onRefresh, colors }: Props) => {
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
         💭 Daily Wisdom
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
            <Ionicons name="refresh" size={18} color="#fff" />
            <Text style={styles.refreshText}>New quote</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: { alignItems: "center", marginBottom: 24 },
  title: { fontSize: 30, fontWeight: "700" },
  quoteContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  quoteCard: {
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    gap: 16,
  },
  quoteText: {
    fontSize: 22,
    lineHeight: 32,
    textAlign: "center",
    marginBottom: 10,
  },
  quoteAuthor: {
    fontSize: 16,
    fontStyle: "italic",
    marginBottom: 10,
  },
  refreshButton: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
  },
  refreshText: { color: "#fff", fontWeight: "600", fontSize: 15 },
});
