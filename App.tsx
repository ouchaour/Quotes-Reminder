import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Screen } from "./src/types";
import { useTheme } from "./src/hooks/useTheme";
import { useQuotes } from "./src/hooks/useQuotes";
import { useReminders } from "./src/hooks/useReminders";
import { NavigationBar } from "./src/components/NavigationBar";
import { HomeScreen } from "./src/screens/HomeScreen";
import { RemindersScreen } from "./src/screens/RemindersScreen";
import { SettingsScreen } from "./src/screens/SettingsScreen";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const { theme, setTheme, colors } = useTheme();
  const { selectedCategory, setCategory, currentQuote, refreshQuote } =
    useQuotes();
  const { reminders, addReminder, updateReminder, deleteReminder } =
    useReminders(selectedCategory);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <View style={styles.content}>
        {currentScreen === "home" && (
          <HomeScreen
            currentQuote={currentQuote}
            onRefresh={refreshQuote}
            colors={colors}
          />
        )}

        {currentScreen === "reminders" && (
          <RemindersScreen
            reminders={reminders}
            onAdd={addReminder}
            onUpdate={updateReminder}
            onDelete={deleteReminder}
            colors={colors}
          />
        )}

        {currentScreen === "settings" && (
          <SettingsScreen
            theme={theme}
            onThemeChange={setTheme}
            selectedCategory={selectedCategory}
            onCategoryChange={setCategory}
            colors={colors}
          />
        )}
      </View>

      <NavigationBar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        colors={colors}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
