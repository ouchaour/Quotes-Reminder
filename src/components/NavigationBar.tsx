import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Screen } from "../types";

type Props = {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  colors: any;
};

export const NavigationBar = ({ currentScreen, onNavigate, colors }: Props) => {
  return (
    <View
      style={[
        styles.navbar,
        { backgroundColor: colors.card, borderTopColor: colors.border },
      ]}
    >
      <TouchableOpacity
        style={styles.navButton}
        onPress={() => onNavigate("home")}
      >
        <Text style={styles.navIcon}>
          {currentScreen === "home" ? "🏠" : "🏡"}
        </Text>
        <Text
          style={[
            styles.navText,
            {
              color: currentScreen === "home" ? colors.accent : colors.subtext,
            },
          ]}
        >
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navButton}
        onPress={() => onNavigate("reminders")}
      >
        <Text style={styles.navIcon}>
          {currentScreen === "reminders" ? "⏰" : "⏲️"}
        </Text>
        <Text
          style={[
            styles.navText,
            {
              color:
                currentScreen === "reminders" ? colors.accent : colors.subtext,
            },
          ]}
        >
          Reminders
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navButton}
        onPress={() => onNavigate("settings")}
      >
        <Text style={styles.navIcon}>
          {currentScreen === "settings" ? "⚙️" : "⚙"}
        </Text>
        <Text
          style={[
            styles.navText,
            {
              color:
                currentScreen === "settings" ? colors.accent : colors.subtext,
            },
          ]}
        >
          Settings
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
    borderTopWidth: 1,
  },
  navButton: {
    flex: 1,
    alignItems: "center",
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    fontWeight: "500",
  },
});
