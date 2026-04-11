import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  RefreshControl,
  Animated,
} from "react-native";
import { useRef, useEffect } from "react";
import { Quote, QuoteCategory } from "../types";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { CategorySection } from "../components/CategorySection";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";
import { ColorPalette, getCategoryColor } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows, screenPadding } from "../theme/spacing";
import {
  useEntranceAnimation,
  usePressAnimation,
} from "../theme/animations";
import { useAdConfig } from "../contexts/AdConfigContext";
import { AdBanner } from "../components/AdBanner";

type Props = {
  currentQuote: Quote;
  onRefresh: () => void;
  isFavorite: (quote: Quote) => boolean;
  onToggleFavorite: (quote: Quote) => void;
  onNavigateToCategory: (category: QuoteCategory) => void;
  onAddReminder: (day: string, time: string) => Promise<boolean>;
  getQuotesByCategory: (category: QuoteCategory) => Quote[];
  loading: boolean;
  refreshCategories: () => void;
  colors: ColorPalette;
};

const CATEGORIES: {
  key: QuoteCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: "motivation", label: "Motivation", icon: "flame" },
  { key: "success", label: "Success", icon: "trophy" },
  { key: "wisdom", label: "Wisdom", icon: "school" },
  { key: "inspiration", label: "Inspiration", icon: "sparkles" },
];

const getGreeting = (): { text: string; emoji: string } => {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "Good Morning", emoji: "☀️" };
  if (hour < 17) return { text: "Good Afternoon", emoji: "🌤️" };
  if (hour < 21) return { text: "Good Evening", emoji: "🌅" };
  return { text: "Good Night", emoji: "🌙" };
};

export const HomeScreen = ({
  currentQuote,
  onRefresh,
  isFavorite,
  onToggleFavorite,
  onNavigateToCategory,
  onAddReminder,
  getQuotesByCategory,
  loading,
  refreshCategories,
  colors,
}: Props) => {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [showActionsModal, setShowActionsModal] = useState(false);
  const [showReminderSheet, setShowReminderSheet] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { incrementActionCount } = useAdConfig();

  const headerAnim = useEntranceAnimation(0, 20);
  const heroAnim = useEntranceAnimation(150, 30);
  const { scale: refreshScale, onPressIn, onPressOut } = usePressAnimation();

  const greeting = getGreeting();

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

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshCategories();
    await onRefresh();
    incrementActionCount();
    setRefreshing(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
      >
        {/* Header with greeting */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: headerAnim.opacity,
              transform: [{ translateY: headerAnim.translateY }],
            },
          ]}
        >
          <Text style={[styles.greeting, { color: colors.subtext }]}>
            {greeting.emoji} {greeting.text}
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            Daily Wisdom
          </Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>
            Find inspiration for every moment
          </Text>
        </Animated.View>

        {/* Hero Quote Card */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: heroAnim.opacity,
              transform: [{ translateY: heroAnim.translateY }],
            },
          ]}
        >
          <View
            style={[
              styles.heroCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            {/* Gradient-like accent top bar */}
            <View style={styles.heroAccent}>
              <View
                style={[
                  styles.heroAccentLeft,
                  { backgroundColor: colors.gradientStart },
                ]}
              />
              <View
                style={[
                  styles.heroAccentRight,
                  { backgroundColor: colors.gradientEnd },
                ]}
              />
            </View>

            {/* Label */}
            <View style={styles.heroLabel}>
              <View
                style={[
                  styles.heroLabelBadge,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons name="sunny" size={14} color={colors.accent} />
                <Text
                  style={[styles.heroLabelText, { color: colors.accent }]}
                >
                  Quote of the Day
                </Text>
              </View>
            </View>

            {/* Quote content */}
            <View style={styles.heroContent}>
              <Text
                style={[styles.heroQuoteMark, { color: colors.accent }]}
              >
                "
              </Text>
              <Text style={[styles.heroText, { color: colors.text }]}>
                {currentQuote.text}
              </Text>
              <Text style={[styles.heroAuthor, { color: colors.subtext }]}>
                — {currentQuote.author}
              </Text>
            </View>

            {/* Action buttons */}
            <View style={styles.heroActions}>
              <TouchableOpacity
                onPress={() => {
                  if (currentQuote) {
                    onToggleFavorite(currentQuote);
                    incrementActionCount();
                  }
                }}
                style={[
                  styles.heroActionBtn,
                  { backgroundColor: colors.bgAlt },
                ]}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={
                    isFavorite(currentQuote) ? "heart" : "heart-outline"
                  }
                  size={20}
                  color={
                    isFavorite(currentQuote)
                      ? colors.favorite
                      : colors.subtext
                  }
                />
              </TouchableOpacity>

              <Animated.View
                style={{ transform: [{ scale: refreshScale }] }}
              >
                <TouchableOpacity
                  style={[
                    styles.refreshButton,
                    { backgroundColor: colors.accent },
                  ]}
                  onPress={onRefresh}
                  onPressIn={onPressIn}
                  onPressOut={onPressOut}
                  activeOpacity={1}
                >
                  <Ionicons name="refresh" size={16} color="#fff" />
                  <Text style={styles.refreshText}>New Quote</Text>
                </TouchableOpacity>
              </Animated.View>

              <TouchableOpacity
                onPress={() => handleQuotePress(currentQuote)}
                style={[
                  styles.heroActionBtn,
                  { backgroundColor: colors.bgAlt },
                ]}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="ellipsis-horizontal"
                  size={20}
                  color={colors.subtext}
                />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        <AdBanner size="LARGE_BANNER" containerStyle={{ marginBottom: spacing["2xl"] }} />

        {/* Category Sections */}
        {CATEGORIES.map((category) => (
          <CategorySection
            key={category.key}
            category={category.key}
            title={category.label}
            icon={
              <Ionicons
                name={category.icon}
                size={20}
                color={getCategoryColor(category.key, colors)}
              />
            }
            quotes={getQuotesByCategory(category.key)}
            onSeeAll={() => onNavigateToCategory(category.key)}
            isFavorite={isFavorite}
            onQuotePress={handleQuotePress}
            colors={colors}
            loading={loading}
          />
        ))}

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
    paddingTop: screenPadding.top,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["2xl"],
  },
  greeting: {
    ...typography.labelSmall,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    opacity: 0.8,
  },
  heroSection: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["3xl"],
  },
  heroCard: {
    borderRadius: radius["2xl"],
    borderWidth: 1,
    overflow: "hidden",
    ...shadows.lg,
  },
  heroAccent: {
    flexDirection: "row",
    height: 4,
  },
  heroAccentLeft: {
    flex: 1,
    borderTopLeftRadius: radius["2xl"],
  },
  heroAccentRight: {
    flex: 1,
    borderTopRightRadius: radius["2xl"],
  },
  heroLabel: {
    paddingHorizontal: spacing["2xl"],
    paddingTop: spacing.xl,
  },
  heroLabelBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  heroLabelText: {
    ...typography.caption,
    fontWeight: "600",
  },
  heroContent: {
    paddingHorizontal: spacing["2xl"],
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  heroQuoteMark: {
    fontSize: 48,
    fontWeight: "800",
    lineHeight: 48,
    opacity: 0.2,
    marginBottom: -8,
    marginLeft: -4,
  },
  heroText: {
    ...typography.quote,
    marginBottom: spacing.md,
  },
  heroAuthor: {
    ...typography.quoteAuthor,
    opacity: 0.75,
  },
  heroActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingHorizontal: spacing["2xl"],
    paddingBottom: spacing["2xl"],
  },
  heroActionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  refreshButton: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.full,
    alignItems: "center",
    ...shadows.sm,
  },
  refreshText: {
    color: "#fff",
    ...typography.labelSmall,
    fontWeight: "700",
  },
  bottomPadding: {
    height: spacing["4xl"],
  },
});
