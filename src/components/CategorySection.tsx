import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote, QuoteCategory } from "../types";
import { QuoteCard } from "./QuoteCard";
import { ColorPalette, getCategoryColor } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows } from "../theme/spacing";
import { useEntranceAnimation } from "../theme/animations";

type Props = {
  category: QuoteCategory;
  title: string;
  icon: React.ReactNode;
  quotes: Quote[];
  onSeeAll: () => void;
  isFavorite: (quote: Quote) => boolean;
  onQuotePress: (quote: Quote) => void;
  colors: ColorPalette;
  loading?: boolean;
};

const ShimmerCard = ({ colors }: { colors: ColorPalette }) => (
  <View
    style={[
      styles.shimmerCard,
      { backgroundColor: colors.shimmer, borderColor: colors.borderLight },
    ]}
  >
    <View
      style={[styles.shimmerLine, { backgroundColor: colors.border, width: "80%" }]}
    />
    <View
      style={[styles.shimmerLine, { backgroundColor: colors.border, width: "100%" }]}
    />
    <View
      style={[styles.shimmerLine, { backgroundColor: colors.border, width: "60%" }]}
    />
    <View
      style={[
        styles.shimmerLineSm,
        { backgroundColor: colors.border, width: "40%", marginTop: 12 },
      ]}
    />
  </View>
);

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
  const { opacity, translateY } = useEntranceAnimation(200);
  const categoryColor = getCategoryColor(category, colors);

  return (
    <Animated.View
      style={[styles.section, { opacity, transform: [{ translateY }] }]}
    >
      <View style={styles.sectionHeader}>
        <View style={styles.titleContainer}>
          <View
            style={[
              styles.iconBadge,
              { backgroundColor: categoryColor + "18" },
            ]}
          >
            {icon}
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        </View>
        <TouchableOpacity onPress={onSeeAll} style={styles.seeAllButton}>
          <Text style={[styles.seeAllText, { color: colors.accent }]}>
            See all
          </Text>
          <Ionicons name="chevron-forward" size={14} color={colors.accent} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {[0, 1, 2].map((i) => (
            <View key={`shimmer-${i}`} style={styles.cardWrapper}>
              <ShimmerCard colors={colors} />
            </View>
          ))}
        </ScrollView>
      ) : quotes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="document-text-outline"
            size={32}
            color={colors.subtext}
          />
          <Text style={[styles.emptyText, { color: colors.subtext }]}>
            No quotes available
          </Text>
        </View>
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
                index={index}
              />
            </View>
          ))}
        </ScrollView>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing["3xl"],
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing["2xl"],
    marginBottom: spacing.lg,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h3,
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  seeAllText: {
    ...typography.labelSmall,
  },
  scrollContent: {
    paddingLeft: spacing["2xl"],
    paddingRight: spacing.md,
  },
  cardWrapper: {
    width: 280,
    marginRight: spacing.md,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: spacing["4xl"],
    gap: spacing.sm,
  },
  emptyText: {
    ...typography.bodySmall,
    textAlign: "center",
  },
  // Shimmer skeleton styles
  shimmerCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing["2xl"],
    height: 170,
    justifyContent: "center",
    gap: spacing.sm,
  },
  shimmerLine: {
    height: 12,
    borderRadius: 6,
    opacity: 0.5,
  },
  shimmerLineSm: {
    height: 10,
    borderRadius: 5,
    opacity: 0.4,
  },
});
