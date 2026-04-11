import { useState, useEffect } from "react";
import { StyleSheet, View, Animated } from "react-native";
import { StatusBar } from "expo-status-bar";
import * as Font from "expo-font";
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
import { AdProvider } from "./src/contexts/AdConfigContext";
import { AdBanner } from "./src/components/AdBanner";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootSiblingParent } from "react-native-root-siblings";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from "@expo-google-fonts/inter";

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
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

  // Screen transition animation
  const fadeAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    loadFonts();
  }, []);

  const loadFonts = async () => {
    try {
      await Font.loadAsync({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
        Inter_800ExtraBold,
      });
    } catch (e) {
      console.warn("Font loading failed, using system fonts:", e);
    } finally {
      setFontsLoaded(true);
    }
  };

  const handleScreenChange = (screen: Screen) => {
    // Fade out
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => {
      setCurrentScreen(screen);
      // Fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  };

  if (!fontsLoaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.bg }]}>
        <StatusBar style={theme === "dark" ? "light" : "dark"} />
      </View>
    );
  }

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
    <AdProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
        <RootSiblingParent>
          <StatusBar style={theme === "dark" ? "light" : "dark"} />

          <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
            {renderScreen()}
          </Animated.View>

          {currentScreen !== "settings" && !categoryDetailScreen && (
            <AdBanner />
          )}

          {!categoryDetailScreen && (
            <NavigationBar
              currentScreen={currentScreen}
              onNavigate={handleScreenChange}
              colors={colors}
            />
          )}
        </RootSiblingParent>
      </SafeAreaView>
    </AdProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
