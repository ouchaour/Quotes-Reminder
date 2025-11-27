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
import { RootSiblingParent } from "react-native-root-siblings";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [categoryDetailScreen, setCategoryDetailScreen] =
    useState<QuoteCategory | null>(null);

  const { theme, setTheme, colors } = useTheme();
  const {
    selectedCategory,
    setCategory,
    currentQuote,
    refreshQuote,
    getQuotesByCategory,
    loading,
    refreshCategories,
    clearCache,
  } = useQuotes();
  const { reminders, addReminder, updateReminder, deleteReminder } =
    useReminders(selectedCategory);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const renderScreen = () => {
    if (categoryDetailScreen) {
      return (
        <CategoryDetailScreen
          category={categoryDetailScreen}
          quotes={getQuotesByCategory(categoryDetailScreen)}
          onBack={() => setCategoryDetailScreen(null)}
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
            onNavigateToCategory={setCategoryDetailScreen}
            onAddReminder={addReminder}
            getQuotesByCategory={getQuotesByCategory}
            loading={loading}
            refreshCategories={refreshCategories}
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
            onClearCache={clearCache}
            colors={colors}
          />
        );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <RootSiblingParent>
        <StatusBar style={theme === "dark" ? "light" : "dark"} />

        <View style={styles.content}>{renderScreen()}</View>

        {!categoryDetailScreen && (
          <NavigationBar
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            colors={colors}
          />
        )}
      </RootSiblingParent>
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
