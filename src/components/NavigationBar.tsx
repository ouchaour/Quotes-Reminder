import { useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../types";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { spacing, radius } from "../theme/spacing";

type Props = {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  colors: ColorPalette;
};

const TABS: {
  key: Screen;
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    key: "home",
    label: "Home",
    activeIcon: "home",
    inactiveIcon: "home-outline",
  },
  {
    key: "favorites",
    label: "Favorites",
    activeIcon: "heart",
    inactiveIcon: "heart-outline",
  },
  {
    key: "reminders",
    label: "Reminders",
    activeIcon: "alarm",
    inactiveIcon: "alarm-outline",
  },
  {
    key: "settings",
    label: "Settings",
    activeIcon: "settings",
    inactiveIcon: "settings-outline",
  },
];

export const NavigationBar = ({ currentScreen, onNavigate, colors }: Props) => {
  const scaleAnims = useRef(TABS.map(() => new Animated.Value(1))).current;

  const handlePress = (tab: Screen, index: number) => {
    // Bounce animation on tab press
    Animated.sequence([
      Animated.spring(scaleAnims[index], {
        toValue: 1.2,
        tension: 300,
        friction: 10,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnims[index], {
        toValue: 1,
        tension: 200,
        friction: 15,
        useNativeDriver: true,
      }),
    ]).start();

    onNavigate(tab);
  };

  return (
    <View
      style={[
        styles.navbar,
        {
          backgroundColor: colors.navBg,
          borderTopColor: colors.border,
        },
      ]}
    >
      {TABS.map((tab, index) => {
        const isActive = currentScreen === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.navButton}
            onPress={() => handlePress(tab.key, index)}
            activeOpacity={0.7}
          >
            <Animated.View
              style={[
                styles.iconWrapper,
                isActive && [
                  styles.activeIconWrapper,
                  { backgroundColor: colors.accentLight },
                ],
                { transform: [{ scale: scaleAnims[index] }] },
              ]}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.inactiveIcon}
                size={22}
                color={isActive ? colors.accent : colors.subtext}
              />
            </Animated.View>

            <Text
              style={[
                styles.navText,
                { color: isActive ? colors.accent : colors.subtext },
                isActive && styles.activeNavText,
              ]}
            >
              {tab.label}
            </Text>

            {/* Active dot indicator */}
            {isActive && (
              <View
                style={[styles.activeDot, { backgroundColor: colors.accent }]}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    paddingTop: spacing.sm,
    paddingBottom: Platform.OS === "ios" ? spacing.xl : spacing.md,
    borderTopWidth: 1,
  },
  navButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  iconWrapper: {
    width: 40,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
  },
  activeIconWrapper: {
    borderRadius: radius.lg,
    width: 48,
  },
  navText: {
    ...typography.navLabel,
  },
  activeNavText: {
    fontWeight: "700",
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
});
