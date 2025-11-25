import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Screen, QuoteCategory } from "./src/types";
import { useTheme } from "./src/hooks/useTheme";
import { useQuotes } from "./src/hooks/useQuotes";
import { useReminders } from "./src/hooks/useReminders";
import { NavigationBar } from "./src/components/NavigationBar";
import { HomeScreen } from "./src/screens/HomeScreen";
import { useFavorites } from "./src/hooks/useFavorites";
import { CategoryDetailScreen } from "./src/screens/CategoryDetailScreen";
import { FavoritesScreen } from "./src/screens/FavoritesScreen";
import { RemindersScreen } from "./src/screens/RemindersScreen";
import { SettingsScreen } from "./src/screens/SettingsScreen";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [categoryDetailScreen, setCategoryDetailScreen] =
    useState<QuoteCategory | null>(null);

  const { theme, setTheme, colors } = useTheme();
  const { selectedCategory, setCategory, currentQuote, refreshQuote } =
    useQuotes();
  const { reminders, addReminder, updateReminder, deleteReminder } =
    useReminders(selectedCategory);
    
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const handleNavigateToCategory = (category: QuoteCategory) => {
    setCategoryDetailScreen(category);
  };

  const handleBackFromCategory = () => {
    setCategoryDetailScreen(null);
  };

  const renderScreen = () => {
    if (categoryDetailScreen) {
      return (
        <CategoryDetailScreen
          category={categoryDetailScreen}
          onBack={handleBackFromCategory}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onAddReminder={addReminder}
          colors={colors}
        />
      );
    }

    switch (currentScreen) {
      case "home":
        return (
          <HomeScreen
            currentQuote={currentQuote}
            onRefresh={refreshQuote}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onNavigateToCategory={handleNavigateToCategory}
            onAddReminder={addReminder}
            colors={colors}
          />
        );

      case "favorites":
        return (
          <FavoritesScreen
            favorites={favorites}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onAddReminder={addReminder}
            colors={colors}
          />
        );

      case "reminders":
        return (
          <RemindersScreen
            reminders={reminders}
            onAdd={addReminder}
            onUpdate={updateReminder}
            onDelete={deleteReminder}
            colors={colors}
          />
        );

      case "settings":
        return (
          <SettingsScreen
            theme={theme}
            onThemeChange={setTheme}
            selectedCategory={selectedCategory}
            onCategoryChange={setCategory}
            colors={colors}
          />
        );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <View style={styles.content}>{renderScreen()}</View>

      {!categoryDetailScreen && (
        <NavigationBar
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
          colors={colors}
        />
      )}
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
