import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Animated,
} from "react-native";
import { useRef, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import Toast from "react-native-root-toast";
import { Quote } from "../types";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows } from "../theme/spacing";

type Props = {
  visible: boolean;
  quote: Quote | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
  onSetReminder: () => void;
  colors: ColorPalette;
};

export const QuoteActionsModal = ({
  visible,
  quote,
  isFavorite,
  onClose,
  onToggleFavorite,
  onSetReminder,
  colors,
}: Props) => {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 120,
          friction: 14,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(300);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  if (!quote) return null;

  const handleCopy = async () => {
    await Clipboard.setStringAsync(`"${quote.text}" — ${quote.author}`);

    Toast.show("Copied to clipboard!", {
      duration: Toast.durations.SHORT,
      position: Toast.positions.BOTTOM,
      shadow: true,
      animation: true,
      backgroundColor: colors.card,
      textColor: colors.text,
      opacity: 0.95,
      containerStyle: {
        borderRadius: radius.lg,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
      },
    });
    onClose();
  };

  const actions = [
    {
      icon: isFavorite ? "heart" : ("heart-outline" as const),
      label: isFavorite ? "Remove from Favorites" : "Add to Favorites",
      color: isFavorite ? colors.favorite : colors.accent,
      onPress: () => {
        onToggleFavorite();
        onClose();
      },
    },
    {
      icon: "notifications-outline" as const,
      label: "Set Reminder",
      color: colors.accent,
      onPress: () => {
        onSetReminder();
        onClose();
      },
    },
    {
      icon: "copy-outline" as const,
      label: "Copy Quote",
      color: colors.accent,
      onPress: handleCopy,
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.card,
            shadowColor: colors.shadow,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Handle bar */}
        <View
          style={[styles.handleBar, { backgroundColor: colors.border }]}
        />

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <View
            style={[
              styles.closeCircle,
              { backgroundColor: colors.accentLight },
            ]}
          >
            <Ionicons name="close" size={18} color={colors.subtext} />
          </View>
        </TouchableOpacity>

        {/* Quote Preview */}
        <View style={styles.previewContainer}>
          <Text style={[styles.previewQuoteMark, { color: colors.accent }]}>
            "
          </Text>
          <Text style={[styles.previewText, { color: colors.text }]}>
            {quote.text}
          </Text>
          <Text style={[styles.previewAuthor, { color: colors.subtext }]}>
            — {quote.author}
          </Text>
        </View>

        {/* Divider */}
        <View
          style={[styles.divider, { backgroundColor: colors.border }]}
        />

        {/* Actions */}
        <View style={styles.actions}>
          {actions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.action,
                { backgroundColor: colors.bgAlt },
              ]}
              onPress={action.onPress}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: action.color + "15" },
                ]}
              >
                <Ionicons
                  name={action.icon as any}
                  size={20}
                  color={action.color}
                />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>
                {action.label}
              </Text>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={colors.subtext}
              />
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingTop: spacing.md,
    paddingBottom: spacing["4xl"],
    paddingHorizontal: spacing.xl,
    borderTopLeftRadius: radius["3xl"],
    borderTopRightRadius: radius["3xl"],
    ...shadows.xl,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: spacing.xl,
  },
  closeButton: {
    position: "absolute",
    top: spacing.lg,
    right: spacing.lg,
    zIndex: 1,
  },
  closeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  previewContainer: {
    alignItems: "center",
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  previewQuoteMark: {
    fontSize: 36,
    fontWeight: "800",
    lineHeight: 36,
    opacity: 0.3,
    marginBottom: -4,
  },
  previewText: {
    ...typography.bodyLarge,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  previewAuthor: {
    ...typography.quoteAuthor,
    opacity: 0.8,
  },
  divider: {
    height: 1,
    marginHorizontal: spacing.sm,
    marginBottom: spacing.xl,
  },
  actions: {
    gap: spacing.sm,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    ...typography.label,
    flex: 1,
  },
});
