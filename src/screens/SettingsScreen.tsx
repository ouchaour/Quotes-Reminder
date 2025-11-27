import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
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
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: 60 }}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        <Ionicons name="settings-outline" size={30} color={colors.accent} />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Appearance
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accent + "20" },
                ]}
              >
                <Ionicons
                  name={theme === "dark" ? "moon" : "sunny"}
                  size={20}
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
              onValueChange={(value) => onThemeChange(value ? "dark" : "light")}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </View>

      {/* Quote Category Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Quote Category
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.subtext }]}>
          Type of quote of the Day you want to receive
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          {categories.map((category, index) => (
            <View key={category}>
              <TouchableOpacity
                style={styles.settingRow}
                onPress={() => onCategoryChange(category)}
              >
                <View style={styles.settingLeft}>
                  <View
                    style={[
                      styles.iconContainer,
                      {
                        backgroundColor:
                          selectedCategory === category
                            ? colors.accent
                            : colors.accent + "20",
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        category === "all"
                          ? "grid-outline"
                          : category === "motivation"
                          ? "flame-outline"
                          : category === "success"
                          ? "trophy-outline"
                          : category === "wisdom"
                          ? "bulb-outline"
                          : "star-outline"
                      }
                      size={20}
                      color={
                        selectedCategory === category ? "#fff" : colors.accent
                      }
                    />
                  </View>
                  <View>
                    <Text style={[styles.settingTitle, { color: colors.text }]}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                  </View>
                </View>
                {selectedCategory === category && (
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color={colors.accent}
                  />
                )}
              </TouchableOpacity>
              {index < categories.length - 1 && (
                <View
                  style={[styles.divider, { backgroundColor: colors.border }]}
                />
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Data & Storage */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Data & Storage
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <TouchableOpacity
            style={styles.settingRow}
            onPress={handleClearCache}
          >
            <View style={styles.settingLeft}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#ef444420" }]}
              >
                <Ionicons name="refresh-outline" size={20} color="#ef4444" />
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
            <Ionicons name="chevron-forward" size={20} color={colors.subtext} />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accent + "20" },
                ]}
              >
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color={colors.accent}
                />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Notification Sound
                </Text>
                <Text
                  style={[styles.settingSubtitle, { color: colors.subtext }]}
                >
                  Default
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.subtext} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accent + "20" },
                ]}
              >
                <Ionicons
                  name="shield-checkmark-outline"
                  size={20}
                  color={colors.accent}
                />
              </View>
              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Privacy Policy
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.subtext} />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.accent + "20" },
                ]}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={20}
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
                  1.0.0
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />
        </View>
      </View>

      <Text style={[styles.footer, { color: colors.subtext }]}>
        Made with ❤️ for daily motivation
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: {
    paddingHorizontal: 24,
    marginBottom: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 14,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 14,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginLeft: 70,
  },
  footer: {
    textAlign: "center",
    fontSize: 13,
    marginTop: 20,
    marginBottom: 40,
  },
});
