import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote, QuoteCategory } from "../types";
import { QuoteCard } from "./QuoteCard";

type Props = {
  category: QuoteCategory;
  title: string;
  icon: React.ReactNode;
  quotes: Quote[];
  onSeeAll: () => void;
  isFavorite: (quote: Quote) => boolean;
  onQuotePress: (quote: Quote) => void;
  colors: any;
  loading?: boolean;
};

export const CategorySection = ({
  category,
  title,
  icon,
  quotes,
  onSeeAll,
  isFavorite,
  onQuotePress,
  colors,
  loading = false,
}: Props) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.icon}>{icon}</Text>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        </View>
        <TouchableOpacity onPress={onSeeAll} style={styles.seeAllButton}>
          <Text style={[styles.seeAllText, { color: colors.accent }]}>
            See all
          </Text>
          <Ionicons name="chevron-forward" size={16} color={colors.accent} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      ) : quotes.length === 0 ? (
        <Text style={[styles.emptyText, { color: colors.subtext }]}>
          No quotes available
        </Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {quotes.slice(0, 5).map((quote, index) => (
            <View key={`${category}-${index}`} style={styles.cardWrapper}>
              <QuoteCard
                quote={quote}
                isFavorite={isFavorite(quote)}
                onPress={() => onQuotePress(quote)}
                colors={colors}
                compact
              />
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
  },
  scrollContent: {
    paddingLeft: 24,
    paddingRight: 12,
  },
  cardWrapper: {
    width: 280,
    marginRight: 12,
  },
  loadingContainer: {
    height: 160,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 14,
    paddingVertical: 32,
  },
});
