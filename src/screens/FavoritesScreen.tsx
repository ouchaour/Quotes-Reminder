import { useState } from "react";
import { ScrollView, View, Text, StyleSheet, Alert } from "react-native";
import { Quote } from "../types";
import { QuoteCard } from "../components/QuoteCard";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  favorites: Quote[];
  isFavorite: (quote: Quote) => boolean;
  onToggleFavorite: (quote: Quote) => void;
  onAddReminder: (day: string, time: string) => Promise<boolean>;
  colors: any;
};

export const FavoritesScreen = ({
  favorites,
  isFavorite,
  onToggleFavorite,
  onAddReminder,
  colors,
}: Props) => {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [showActionsModal, setShowActionsModal] = useState(false);
  const [showReminderSheet, setShowReminderSheet] = useState(false);

  const handleQuotePress = (quote: Quote) => {
    setSelectedQuote(quote);
    setShowActionsModal(true);
  };

  const handleSetReminder = () => {
    setShowReminderSheet(true);
  };

  const handleReminderConfirm = async (day: string, time: string) => {
    setShowReminderSheet(false);
    const success = await onAddReminder(day, time);
    if (success) {
      Alert.alert("Success", `Reminder set for ${day} at ${time}`);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            ❤️ Favorites
          </Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>
            {favorites.length} saved{" "}
            {favorites.length === 1 ? "quote" : "quotes"}
          </Text>
        </View>

        <View style={styles.quotesContainer}>
          {favorites.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="heart-dislike-outline"
                size={80}
                color={colors.subtext}
                style={{ marginBottom: 16 }}
              />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No favorites yet
              </Text>
              <Text style={[styles.emptyText, { color: colors.subtext }]}>
                Explore quotes and tap the menu to add favorites
              </Text>
            </View>
          ) : (
            favorites.map((quote, index) => (
              <View key={`fav-${index}`} style={styles.quoteWrapper}>
                <QuoteCard
                  quote={quote}
                  isFavorite={isFavorite(quote)}
                  onPress={() => handleQuotePress(quote)}
                  colors={colors}
                />
              </View>
            ))
          )}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      <QuoteActionsModal
        visible={showActionsModal}
        quote={selectedQuote}
        isFavorite={selectedQuote ? isFavorite(selectedQuote) : false}
        onClose={() => setShowActionsModal(false)}
        onToggleFavorite={() =>
          selectedQuote && onToggleFavorite(selectedQuote)
        }
        onSetReminder={handleSetReminder}
        colors={colors}
      />

      <ReminderBottomSheet
        visible={showReminderSheet}
        onClose={() => setShowReminderSheet(false)}
        onConfirm={handleReminderConfirm}
        colors={colors}
      />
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
    alignItems: "center",
    gap: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 15,
  },
  quotesContainer: {
    paddingHorizontal: 24,
  },
  quoteWrapper: {
    marginBottom: 16,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  bottomPadding: {
    height: 50,
  },
});
