import { useState } from "react";
import { ScrollView, View, Text, StyleSheet, Alert, Animated } from "react-native";
import { Quote } from "../types";
import { QuoteCard } from "../components/QuoteCard";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";
import { Ionicons } from "@expo/vector-icons";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, screenPadding } from "../theme/spacing";
import { useEntranceAnimation } from "../theme/animations";
import { useAdConfig } from "../contexts/AdConfigContext";
import { AdBanner } from "../components/AdBanner";

type Props = {
  favorites: Quote[];
  isFavorite: (quote: Quote) => boolean;
  onToggleFavorite: (quote: Quote) => void;
  onAddReminder: (day: string, time: string) => Promise<boolean>;
  colors: ColorPalette;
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
  const { incrementActionCount } = useAdConfig();

  const headerAnim = useEntranceAnimation(0, 20);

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
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: headerAnim.opacity,
              transform: [{ translateY: headerAnim.translateY }],
            },
          ]}
        >
          <Text style={[styles.title, { color: colors.text }]}>
            Favorites
          </Text>
          <View
            style={[
              styles.countBadge,
              { backgroundColor: colors.accentLight },
            ]}
          >
            <Ionicons name="heart" size={14} color={colors.favorite} />
            <Text style={[styles.countText, { color: colors.accent }]}>
              {favorites.length} {favorites.length === 1 ? "quote" : "quotes"}
            </Text>
          </View>
        </Animated.View>

        <AdBanner size="LARGE_BANNER" containerStyle={{ marginBottom: spacing["2xl"] }} />

        <View style={styles.quotesContainer}>
          {favorites.length === 0 ? (
            <View style={styles.emptyState}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons
                  name="heart-outline"
                  size={48}
                  color={colors.accent}
                />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No favorites yet
              </Text>
              <Text style={[styles.emptyText, { color: colors.subtext }]}>
                Tap on any quote to open the actions menu and add it to your
                favorites collection
              </Text>
            </View>
          ) : (
            favorites.map((quote, index) => (
              <QuoteCard
                key={`fav-${index}`}
                quote={quote}
                isFavorite={isFavorite(quote)}
                onPress={() => handleQuotePress(quote)}
                colors={colors}
                index={index}
              />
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
        onToggleFavorite={() => {
          if (selectedQuote) {
            onToggleFavorite(selectedQuote);
            incrementActionCount();
          }
        }}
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
    paddingTop: screenPadding.top,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["2xl"],
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.md,
  },
  countBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  countText: {
    ...typography.caption,
    fontWeight: "600",
  },
  quotesContainer: {
    paddingHorizontal: screenPadding.horizontal,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing["6xl"],
    paddingHorizontal: spacing["3xl"],
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing["2xl"],
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: "center",
    lineHeight: 22,
  },
  bottomPadding: {
    height: spacing["5xl"],
  },
});
