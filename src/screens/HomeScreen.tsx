import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  RefreshControl,
} from "react-native";
import { Quote, QuoteCategory } from "../types";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { CategorySection } from "../components/CategorySection";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";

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
  colors: any;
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
          />
        }
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            💭 Daily Wisdom
          </Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>
            Find inspiration for every moment
          </Text>
        </View>

        <View style={styles.dailySection}>
          <TouchableOpacity
            style={[
              styles.dailyCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            onPress={onRefresh}
            activeOpacity={0.8}
          >
            <Text style={[styles.dailyText, { color: colors.text }]}>
              "{currentQuote.text}"
            </Text>
            <Text style={[styles.dailyAuthor, { color: colors.subtext }]}>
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

        {CATEGORIES.map((category) => (
          <CategorySection
            key={category.key}
            category={category.key}
            title={category.label}
            icon={
              <Ionicons
                name={category.icon}
                size={22}
                color={colors.yellow}
                style={{ marginRight: 6 }}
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
  container: { flex: 1, paddingTop: 60 },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    alignSelf: "center",
    fontSize: 16,
    opacity: 0.9,
  },
  dailySection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  dailyCard: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  dailyText: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: "center",
  },
  dailyAuthor: {
    fontSize: 14,
    fontStyle: "italic",
    textAlign: "center",
  },
  refreshButton: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "center",
  },
  refreshText: { color: "#fff", fontWeight: "600", fontSize: 15 },
  bottomPadding: {
    height: 40,
  },
});
