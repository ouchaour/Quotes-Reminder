import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../types";

type Props = {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  colors: any;
};

export const NavigationBar = ({ currentScreen, onNavigate, colors }: Props) => {
  const tabs = [
    {
      key: "home" as Screen,
      label: "Home",
      activeIcon: "home" as const,
      inactiveIcon: "home-outline" as const,
    },
    {
      key: "favorites" as Screen,
      label: "Favorites",
      activeIcon: "heart" as const,
      inactiveIcon: "heart-outline" as const,
    },
    {
      key: "reminders" as Screen,
      label: "Reminders",
      activeIcon: "alarm" as const,
      inactiveIcon: "alarm-outline" as const,
    },
    {
      key: "settings" as Screen,
      label: "Settings",
      activeIcon: "settings" as const,
      inactiveIcon: "settings-outline" as const,
    },
  ];

  return (
    <View
      style={[
        styles.navbar,
        { backgroundColor: colors.card, borderTopColor: colors.border },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = currentScreen === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.navButton}
            onPress={() => onNavigate(tab.key)}
          >
            <Ionicons
              name={isActive ? tab.activeIcon : tab.inactiveIcon}
              size={26}
              color={isActive ? colors.accent : colors.subtext}
              style={{ marginBottom: 2 }}
            />

            <Text
              style={[
                styles.navText,
                { color: isActive ? colors.accent : colors.subtext },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingBottom: Platform.OS === "ios" ? 20 : 12,
    borderTopWidth: 1,
  },
  navButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    fontSize: 11.5,
    fontWeight: "600",
    marginTop: 1,
  },
});
