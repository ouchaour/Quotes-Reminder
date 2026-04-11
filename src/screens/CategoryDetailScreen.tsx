import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from "react-native";
import { Quote, QuoteCategory } from "../types";
import { Ionicons } from "@expo/vector-icons";
import { QuoteCard } from "../components/QuoteCard";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";
import { ColorPalette, getCategoryColor } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows, screenPadding } from "../theme/spacing";
import {
  useEntranceAnimation,
  usePressAnimation,
} from "../theme/animations";

type Props = {
  category: QuoteCategory;
  quotes: Quote[];
  onBack: () => void;
  isFavorite: (quote: Quote) => boolean;
  onToggleFavorite: (quote: Quote) => void;
  onAddReminder: (day: string, time: string) => Promise<boolean>;
  colors: ColorPalette;
};

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  motivation: "flame",
  success: "trophy",
  wisdom: "school",
  inspiration: "sparkles",
  all: "grid",
};

export const CategoryDetailScreen = ({
  category,
  quotes,
  onBack,
  isFavorite,
  onToggleFavorite,
  onAddReminder,
  colors,
}: Props) => {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [showActionsModal, setShowActionsModal] = useState(false);
  const [showReminderSheet, setShowReminderSheet] = useState(false);

  const headerAnim = useEntranceAnimation(0, 20);
  const { scale: backScale, onPressIn, onPressOut } = usePressAnimation();
  const categoryColor = getCategoryColor(category, colors);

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

  const categoryLabel =
    category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing["4xl"] }}
      >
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
          <Animated.View style={{ transform: [{ scale: backScale }] }}>
            <TouchableOpacity
              onPress={onBack}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              activeOpacity={1}
              style={[
                styles.backButton,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={colors.accent}
              />
            </TouchableOpacity>
          </Animated.View>

          <View style={styles.headerContent}>
            <View style={styles.headerRow}>
              <View
                style={[
                  styles.categoryBadge,
                  { backgroundColor: categoryColor + "18" },
                ]}
              >
                <Ionicons
                  name={
                    (CATEGORY_ICONS[category] || "grid") as any
                  }
                  size={20}
                  color={categoryColor}
                />
              </View>
              <Text style={[styles.title, { color: colors.text }]}>
                {categoryLabel}
              </Text>
            </View>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>
              {quotes.length} {quotes.length === 1 ? "quote" : "quotes"}
            </Text>
          </View>
        </Animated.View>

        {/* Quotes grid */}
        <View style={styles.quotesContainer}>
          {quotes.length === 0 ? (
            <View style={styles.emptyState}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons
                  name="document-text-outline"
                  size={40}
                  color={colors.accent}
                />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No quotes found
              </Text>
              <Text style={[styles.emptyText, { color: colors.subtext }]}>
                Pull down to refresh and load new quotes
              </Text>
            </View>
          ) : (
            quotes.map((quote, index) => (
              <QuoteCard
                key={`detail-${index}`}
                quote={quote}
                isFavorite={isFavorite(quote)}
                onPress={() => handleQuotePress(quote)}
                colors={colors}
                index={index}
              />
            ))
          )}
        </View>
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
    paddingTop: screenPadding.top,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["2xl"],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
  },
  headerContent: {
    gap: spacing.xs,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  categoryBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.body,
    marginLeft: 52,
  },
  quotesContainer: {
    paddingHorizontal: screenPadding.horizontal,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing["6xl"],
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: "center",
    opacity: 0.7,
  },
});
