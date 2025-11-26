import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote, QuoteCategory } from "../types";
import { QuoteCard } from "../components/QuoteCard";
import { QuoteActionsModal } from "../components/QuoteActionsModal";
import { ReminderBottomSheet } from "../components/ReminderBottomSheet";

type Props = {
  category: QuoteCategory;
  quotes: Quote[];
  onBack: () => void;
  isFavorite: (quote: Quote) => boolean;
  onToggleFavorite: (quote: Quote) => void;
  onAddReminder: (day: string, time: string) => Promise<boolean>;
  colors: any;
};

const CATEGORY_INFO: Record<
  QuoteCategory,
  { label: string; icon: keyof typeof Ionicons.glyphMap; description: string }
> = {
  all: {
    label: "All Quotes",
    icon: "star",
    description: "Browse all available quotes",
  },
  motivation: {
    label: "Motivation",
    icon: "flame",
    description: "Push yourself to achieve greatness",
  },
  success: {
    label: "Success",
    icon: "trophy",
    description: "Learn from those who made it",
  },
  wisdom: {
    label: "Wisdom",
    icon: "school",
    description: "Timeless insights and life lessons",
  },
  inspiration: {
    label: "Inspiration",
    icon: "sparkles",
    description: "Spark your creativity and dreams",
  },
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

  const categoryInfo = CATEGORY_INFO[category];

  const handleQuotePress = (quote: Quote) => {
    setSelectedQuote(quote);
    setShowActionsModal(true);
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
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>
            <Ionicons
              name={categoryInfo.icon}
              size={35}
              color={colors.yellow}
              style={{ marginRight: 6 }}
            />
          </Text>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              {categoryInfo.label}
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.subtext }]}>
              {quotes.length} quotes
            </Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.description, { color: colors.subtext }]}>
          {categoryInfo.description}
        </Text>

        <View style={styles.quotesList}>
          {quotes.map((quote, index) => (
            <View key={`${category}-${index}`} style={styles.quoteWrapper}>
              <QuoteCard
                quote={quote}
                isFavorite={isFavorite(quote)}
                onPress={() => handleQuotePress(quote)}
                colors={colors}
              />
            </View>
          ))}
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
        onSetReminder={() => setShowReminderSheet(true)}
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
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerIcon: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 24,
    paddingVertical: 20,
    textAlign: "center",
  },
  quotesList: {
    paddingHorizontal: 24,
  },
  quoteWrapper: {
    marginBottom: 16,
  },
  bottomPadding: {
    height: 40,
  },
});
