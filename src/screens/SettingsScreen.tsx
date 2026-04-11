import React, { useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
  Linking,
  Animated,
} from "react-native";
import { Theme, QuoteCategory } from "../types";
import { Feather } from "@expo/vector-icons";
import { ColorPalette } from "../theme/colors";
import { useEntranceAnimation } from "../theme/animations";

interface SettingsScreenProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  selectedCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
  onClearCache?: () => void;
  colors: ColorPalette;
}

const CATEGORY_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  all: "grid",
  motivation: "zap",
  success: "award",
  wisdom: "book-open",
  inspiration: "star",
};

const PRIVACY_URL = "https://private-gpt-offline-ai.netlify.app/privacy-policy"; // Replace with real URL

export const SettingsScreen = ({
  theme,
  onThemeChange,
  selectedCategory,
  onCategoryChange,
  onClearCache,
  colors,
}: SettingsScreenProps) => {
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

  const SettingsRow = ({
    icon,
    iconColor,
    label,
    value,
    onPress,
    rightElement,
    isDestructive,
  }: {
    icon: string;
    iconColor?: string;
    label: string;
    value?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
    isDestructive?: boolean;
  }) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !rightElement}
    >
      <View
        style={[
          styles.rowIconCircle,
          {
            backgroundColor: isDestructive
              ? "rgba(239, 68, 68, 0.1)"
              : colors.accentLight,
          },
        ]}
      >
        <Feather
          name={icon as any}
          size={17}
          color={isDestructive ? "#ef4444" : iconColor || colors.accent}
        />
      </View>
      <Text
        style={[
          styles.rowLabel,
          { color: isDestructive ? "#ef4444" : colors.text },
        ]}
      >
        {label}
      </Text>
      {rightElement ||
        (value ? (
          <Text style={[styles.rowValue, { color: colors.subtext }]}>
            {value}
          </Text>
        ) : onPress ? (
          <Feather name="chevron-right" size={16} color={colors.subtext} />
        ) : null)}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: 60 }}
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
        <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
          Appearance
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <SettingsRow
            icon={theme === "dark" ? "moon" : "sun"}
            label="Dark Mode"
            rightElement={
              <Switch
                value={theme === "dark"}
                onValueChange={(value) =>
                  onThemeChange(value ? "dark" : "light")
                }
                trackColor={{ false: colors.border, true: colors.accent }}
                thumbColor="#FFF"
              />
            }
          />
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
        <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
          Quote Category
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          {categories.map((category, index) => {
            const isSelected = selectedCategory === category;
            return (
              <View key={category}>
                <TouchableOpacity
                  style={styles.modelInfoRow}
                  onPress={() => onCategoryChange(category)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.rowIconCircle,
                      {
                        backgroundColor: isSelected
                          ? colors.accentLight
                          : colors.card,
                      },
                    ]}
                  >
                    <Feather
                      name={CATEGORY_ICONS[category] as any}
                      size={17}
                      color={isSelected ? colors.accent : colors.subtext}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.rowLabel, { color: colors.text }]}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                  </View>
                  {isSelected && (
                    <View style={styles.changeModelBtn}>
                      <Text style={[styles.changeModelText, { color: colors.accent }]}>
                        Active
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                {index < categories.length - 1 && (
                  <View
                    style={[
                      styles.rowDivider,
                      { backgroundColor: colors.borderLight },
                    ]}
                  />
                )}
              </View>
            );
          })}
        </View>
      </Animated.View>

      {/* Privacy & Legal */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section3Anim.opacity,
            transform: [{ translateY: section3Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
          Privacy & Legal
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <SettingsRow
            icon="shield"
            label="Privacy Policy"
            onPress={() => Linking.openURL(PRIVACY_URL)}
          />
        </View>
      </Animated.View>

      {/* Data Management */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: section4Anim.opacity,
            transform: [{ translateY: section4Anim.translateY }],
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
          Data Management
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <SettingsRow
            icon="refresh-cw"
            label="Clear Quote Cache"
            onPress={handleClearCache}
            isDestructive
          />
        </View>
      </Animated.View>

      {/* About */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
          About
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.aboutContainer}>
            <View
              style={[
                styles.aboutIconCircle,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Feather name="book" size={22} color={colors.accent} />
            </View>
            <Text style={[styles.aboutText, { color: colors.subtext }]}>
              Daily inspiration and wisdom delivered beautifully to your device.
            </Text>
            <Text style={[styles.versionText, { color: colors.subtext }]}>
              Daily Wisdom v2.0.0
            </Text>
            <Text style={[styles.versionSubtext, { color: colors.subtext }]}>
              Made beautifully
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 8,
    marginLeft: 8,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "rgba(0,0,0,0.05)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  rowDivider: {
    height: 1,
    marginLeft: 56,
  },
  rowIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  rowValue: {
    fontSize: 15,
  },
  modelInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  changeModelBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "transparent",
  },
  changeModelText: {
    fontSize: 13,
    fontWeight: "600",
  },
  aboutContainer: {
    alignItems: "center",
    padding: 24,
  },
  aboutIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 12,
  },
  versionText: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    opacity: 0.7,
  },
});
