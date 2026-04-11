import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  Animated,
} from "react-native";
import { Theme, QuoteCategory } from "../types";
import { Ionicons } from "@expo/vector-icons";
import { ColorPalette, getCategoryColor } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows, screenPadding } from "../theme/spacing";
import { useEntranceAnimation } from "../theme/animations";

type Props = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  selectedCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
  onClearCache?: () => void;
  colors: ColorPalette;
};

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  all: "grid-outline",
  motivation: "flame-outline",
  success: "trophy-outline",
  wisdom: "bulb-outline",
  inspiration: "star-outline",
};

export const SettingsScreen = ({
  theme,
  onThemeChange,
  selectedCategory,
  onCategoryChange,
  onClearCache,
  colors,
}: Props) => {
  const categories: QuoteCategory[] = [
    "all",
    "motivation",
    "success",
    "wisdom",
    "inspiration",
  ];

  const headerAnim = useEntranceAnimation(0, 20);
  const section1Anim = useEntranceAnimation(80, 20);
  const section2Anim = useEntranceAnimation(160, 20);
  const section3Anim = useEntranceAnimation(240, 20);
  const section4Anim = useEntranceAnimation(320, 20);

  const handleClearCache = () => {
    Alert.alert(
      "Clear Cache",
      "This will refresh all quotes from the server. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            onClearCache?.();
            Alert.alert("Success", "Cache cleared successfully");
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: spacing["6xl"] }}
      showsVerticalScrollIndicator={false}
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
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        <View
          style={[
            styles.headerBadge,
            { backgroundColor: colors.accentLight },
          ]}
        >
          <Ionicons name="settings" size={18} color={colors.accent} />
        </View>
      </Animated.View>

      {/* Appearance */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section1Anim.opacity,
            transform: [{ translateY: section1Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Appearance
        </Text>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons
                  name={theme === "dark" ? "moon" : "sunny"}
                  size={18}
                  color={colors.accent}
                />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Dark Mode
                </Text>
                <Text
                  style={[styles.settingSubtitle, { color: colors.subtext }]}
                >
                  {theme === "dark" ? "On" : "Off"}
                </Text>
              </View>
            </View>
            <Switch
              value={theme === "dark"}
              onValueChange={(value) =>
                onThemeChange(value ? "dark" : "light")
              }
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </Animated.View>

      {/* Quote Category */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section2Anim.opacity,
            transform: [{ translateY: section2Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quote Category
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.subtext }]}>
          Choose what type of daily quote you'd like to receive
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
          ]}
        >
          {categories.map((category, index) => {
            const isSelected = selectedCategory === category;
            const catColor = getCategoryColor(category, colors);

            return (
              <View key={category}>
                <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() => onCategoryChange(category)}
                  activeOpacity={0.6}
                >
                  <View style={styles.settingLeft}>
                    <View
                      style={[
                        styles.iconContainer,
                        {
                          backgroundColor: isSelected
                            ? catColor
                            : catColor + "18",
                        },
                      ]}
                    >
                      <Ionicons
                        name={CATEGORY_ICONS[category] as any}
                        size={18}
                        color={isSelected ? "#fff" : catColor}
                      />
                    </View>
                    <Text
                      style={[styles.settingTitle, { color: colors.text }]}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                  </View>
                  {isSelected && (
                    <View
                      style={[
                        styles.checkCircle,
                        { backgroundColor: colors.success + "18" },
                      ]}
                    >
                      <Ionicons
                        name="checkmark"
                        size={16}
                        color={colors.success}
                      />
                    </View>
                  )}
                </TouchableOpacity>
                {index < categories.length - 1 && (
                  <View
                    style={[
                      styles.divider,
                      { backgroundColor: colors.borderLight },
                    ]}
                  />
                )}
              </View>
            );
          })}
        </View>
      </Animated.View>

      {/* Data & Storage */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section3Anim.opacity,
            transform: [{ translateY: section3Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Data & Storage
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.settingRow}
            onPress={handleClearCache}
            activeOpacity={0.6}
          >
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: "rgba(239, 68, 68, 0.1)" },
                ]}
              >
                <Ionicons name="refresh" size={18} color="#ef4444" />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: "#ef4444" }]}>
                  Clear Cache
                </Text>
                <Text
                  style={[styles.settingSubtitle, { color: colors.subtext }]}
                >
                  Refresh quotes from server
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.subtext} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* About */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section4Anim.opacity,
            transform: [{ translateY: section4Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          About
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons
                  name="information-circle"
                  size={18}
                  color={colors.accent}
                />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  App Version
                </Text>
                <Text
                  style={[styles.settingSubtitle, { color: colors.subtext }]}
                >
                  2.0.0
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Animated.View>

      {/* Footer */}
      <Text style={[styles.footer, { color: colors.subtext }]}>
        Made with ❤️ for daily motivation
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: screenPadding.top,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["3xl"],
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    ...typography.h1,
  },
  headerBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["2xl"],
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.bodySmall,
    marginBottom: spacing.lg,
  },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    overflow: "hidden",
    marginTop: spacing.sm,
    ...shadows.sm,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: spacing.md,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    ...typography.label,
    marginBottom: 1,
  },
  settingSubtitle: {
    ...typography.caption,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
    marginLeft: 68,
  },
  footer: {
    ...typography.caption,
    textAlign: "center",
    marginTop: spacing.xl,
    marginBottom: spacing["4xl"],
  },
});
