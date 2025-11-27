import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Theme, QuoteCategory } from "../types";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  selectedCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
  onClearCache?: () => void;
  colors: any;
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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          <Ionicons
            name="settings"
            size={32}
            color={colors.accent}
            style={{ marginBottom: 6 }}
          />{" "}
          Settings
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Appearance
        </Text>
        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              { backgroundColor: colors.card, borderColor: colors.border },
              theme === "dark" && {
                backgroundColor: colors.accent,
                borderColor: colors.accent,
              },
            ]}
            onPress={() => onThemeChange("dark")}
          >
            <Ionicons
              name="moon"
              size={22}
              color={theme === "dark" ? "#fbff00ff" : colors.text}
            />
            <Text
              style={[
                styles.optionText,
                { color: colors.text },
                theme === "dark" && { color: "#fbff00ff" },
              ]}
            >
              Dark
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              { backgroundColor: colors.card, borderColor: colors.border },
              theme === "light" && {
                backgroundColor: colors.accent,
                borderColor: colors.accent,
              },
            ]}
            onPress={() => onThemeChange("light")}
          >
            <Ionicons
              name="sunny"
              size={22}
              color={theme === "light" ? "#fbff00ff" : colors.text}
            />
            <Text
              style={[
                styles.optionText,
                { color: colors.text },
                theme === "light" && { color: "#fbff00ff" },
              ]}
            >
              Light
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quote Category
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.subtext }]}>
          Choose the type of quotes you want to receive
        </Text>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedCategory === category && {
                backgroundColor: colors.accent,
              },
            ]}
            onPress={() => onCategoryChange(category)}
          >
            <Text
              style={[
                styles.categoryText,
                { color: colors.text },
                selectedCategory === category && { color: "#fff" },
              ]}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
            {selectedCategory === category && (
              <Ionicons name="checkmark" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Cache</Text>
        <TouchableOpacity
          style={[
            styles.cacheButton,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          onPress={handleClearCache}
        >
          <Ionicons name="trash-outline" size={20} color={colors.accent} />
          <Text style={[styles.cacheButtonText, { color: colors.text }]}>
            Clear Cache
          </Text>
        </TouchableOpacity>
        <Text style={[styles.cacheInfo, { color: colors.subtext }]}>
          Quotes are cached for 1 hour to reduce API requests. Clear cache to
          fetch fresh quotes.
        </Text>
      </View>

      <View style={[styles.section, styles.infoSection]}>
        <Text style={[styles.infoTitle, { color: colors.text }]}>About</Text>
        <Text style={[styles.infoText, { color: colors.subtext }]}>
          Quotes Reminder helps you stay motivated with daily inspirational
          quotes delivered at your preferred times.
        </Text>
        <Text style={[styles.version, { color: colors.subtext }]}>
          Version 1.0.0
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: { alignItems: "center", marginBottom: 32 },
  title: { fontSize: 28, fontWeight: "700" },
  section: { paddingHorizontal: 24, marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  sectionSubtitle: { fontSize: 14, marginBottom: 16 },
  optionsRow: { flexDirection: "row", gap: 12 },
  optionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
  },
  optionText: { fontSize: 16, fontWeight: "600" },
  categoryButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  categoryText: { fontSize: 16, fontWeight: "500" },
  checkmark: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  cacheButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  cacheButtonText: { fontSize: 16, fontWeight: "500" },
  cacheInfo: { fontSize: 12, marginTop: 8, lineHeight: 18 },
  infoSection: { paddingBottom: 40 },
  infoTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  infoText: { fontSize: 14, lineHeight: 20, marginBottom: 16 },
  version: { fontSize: 12, textAlign: "center" },
});
