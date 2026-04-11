import { useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote } from "../types";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, shadows, spacing } from "../theme/spacing";
import { usePressAnimation, useEntranceAnimation } from "../theme/animations";

type Props = {
  quote: Quote;
  isFavorite: boolean;
  onPress: () => void;
  colors: ColorPalette;
  compact?: boolean;
  index?: number;
};

export const QuoteCard = ({
  quote,
  isFavorite,
  onPress,
  colors,
  compact = false,
  index = 0,
}: Props) => {
  const { scale, onPressIn, onPressOut } = usePressAnimation();
  const { opacity, translateY } = useEntranceAnimation(index * 80, 16);

  return (
    <Animated.View
      style={[
        { opacity, transform: [{ translateY }, { scale }] },
      ]}
    >
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
          compact && styles.compactCard,
        ]}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
      >
        {/* Decorative accent line */}
        <View
          style={[
            styles.accentLine,
            { backgroundColor: colors.accent },
          ]}
        />

        {/* Favorite badge */}
        {isFavorite && (
          <View
            style={[
              styles.favoriteBadge,
              { backgroundColor: colors.favorite },
            ]}
          >
            <Ionicons name="heart" size={12} color="#fff" />
          </View>
        )}

        <View style={styles.content}>
          {/* Opening quote mark */}
          <Text
            style={[
              styles.quoteMark,
              { color: colors.accent, opacity: 0.2 },
            ]}
          >
            "
          </Text>

          <Text
            style={[
              compact ? styles.compactText : styles.quoteText,
              { color: colors.text },
            ]}
          >
            {quote.text}
          </Text>

          <Text
            style={[
              styles.quoteAuthor,
              { color: colors.subtext },
              compact && styles.compactAuthor,
            ]}
          >
            — {quote.author}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    marginBottom: spacing.lg,
    overflow: "hidden",
    ...shadows.md,
  },
  compactCard: {
    marginBottom: spacing.md,
  },
  accentLine: {
    height: 3,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  content: {
    padding: spacing["2xl"],
    paddingTop: spacing.xl,
  },
  quoteMark: {
    fontSize: 48,
    fontWeight: "800",
    lineHeight: 48,
    marginBottom: -12,
    marginLeft: -4,
  },
  quoteText: {
    ...typography.quote,
    marginBottom: spacing.md,
  },
  compactText: {
    ...typography.quoteSmall,
    marginBottom: spacing.sm,
  },
  quoteAuthor: {
    ...typography.quoteAuthor,
    opacity: 0.85,
  },
  compactAuthor: {
    fontSize: 12,
  },
  favoriteBadge: {
    position: "absolute",
    top: spacing.lg,
    right: spacing.lg,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
});
