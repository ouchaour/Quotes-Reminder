import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Reminder, DAYS } from "../types";
import { TimePickerModal } from "../components/TimePickerModal";
import { EditReminderModal } from "../components/EditReminderModal";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows, screenPadding } from "../theme/spacing";
import {
  useEntranceAnimation,
  usePressAnimation,
} from "../theme/animations";

type Props = {
  reminders: Reminder[];
  onAdd: (day: string, time: string) => Promise<boolean>;
  onUpdate: (id: string, day: string, time: string) => Promise<boolean>;
  onDelete: (reminder: Reminder) => void;
  colors: ColorPalette;
};

const DAY_SHORT_MAP: Record<string, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

const DAY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  Monday: "calendar-outline",
  Tuesday: "calendar-outline",
  Wednesday: "calendar-outline",
  Thursday: "calendar-outline",
  Friday: "calendar-outline",
  Saturday: "sunny-outline",
  Sunday: "sunny-outline",
};

export const RemindersScreen = ({
  reminders,
  onAdd,
  onUpdate,
  onDelete,
  colors,
}: Props) => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [selectedTime, setSelectedTime] = useState("08:00");
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);

  const headerAnim = useEntranceAnimation(0, 20);
  const formAnim = useEntranceAnimation(100, 24);
  const listAnim = useEntranceAnimation(200, 24);
  const { scale: addScale, onPressIn, onPressOut } = usePressAnimation();

  const handleAddReminder = async () => {
    const success = await onAdd(selectedDay, selectedTime);
    if (success) Alert.alert("Success", "Reminder added successfully!");
  };

  const handleEditReminder = (reminder: Reminder) => {
    setEditingReminder(reminder);
  };

  const handleUpdateReminder = async (day: string, time: string) => {
    if (!editingReminder) return;
    const success = await onUpdate(editingReminder.id, day, time);
    if (success) {
      Alert.alert("Success", "Reminder updated successfully!");
      setEditingReminder(null);
    }
  };

  const handleDeleteReminder = (reminder: Reminder) => {
    Alert.alert(
      "Delete Reminder",
      `Remove ${reminder.day} at ${reminder.time}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(reminder),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: spacing["6xl"] }}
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
        <Text style={[styles.title, { color: colors.text }]}>Reminders</Text>
        <View
          style={[
            styles.headerBadge,
            { backgroundColor: colors.accentLight },
          ]}
        >
          <Ionicons
            name="notifications"
            size={18}
            color={colors.accent}
          />
        </View>
      </Animated.View>

      {/* Add Reminder Section */}
      <Animated.View
        style={[
          styles.section,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
            opacity: formAnim.opacity,
            transform: [{ translateY: formAnim.translateY }],
          },
        ]}
      >
        <View style={styles.sectionHeader}>
          <View
            style={[
              styles.sectionIcon,
              { backgroundColor: colors.accentLight },
            ]}
          >
            <Ionicons name="add-circle" size={18} color={colors.accent} />
          </View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            New Reminder
          </Text>
        </View>

        {/* Day selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayPicker}
          contentContainerStyle={{ paddingRight: spacing.md }}
        >
          {DAYS.map((day) => {
            const active = selectedDay === day;
            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.bgAlt,
                  },
                  active && {
                    backgroundColor: colors.accent,
                    borderColor: colors.accent,
                  },
                ]}
                onPress={() => setSelectedDay(day)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: colors.subtext },
                    active && { color: "#fff", fontWeight: "700" },
                  ]}
                >
                  {day.slice(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Time selector */}
        <View style={styles.timeRow}>
          <Text style={[styles.timeLabel, { color: colors.subtext }]}>
            TIME
          </Text>
          <TouchableOpacity
            style={[
              styles.timeDisplay,
              {
                backgroundColor: colors.bgAlt,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setShowTimePicker(true)}
            activeOpacity={0.7}
          >
            <Text style={[styles.timeDisplayText, { color: colors.text }]}>
              {selectedTime}
            </Text>
            <View
              style={[
                styles.timeIcon,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons name="time" size={20} color={colors.accent} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Add button */}
        <Animated.View style={{ transform: [{ scale: addScale }] }}>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.accent }]}
            onPress={handleAddReminder}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            activeOpacity={1}
          >
            <Ionicons name="add-circle" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Reminder</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>

      {/* Active Reminders List */}
      <Animated.View
        style={[
          styles.sectionList,
          {
            opacity: listAnim.opacity,
            transform: [{ translateY: listAnim.translateY }],
          },
        ]}
      >
        <View style={styles.listHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Active Reminders
          </Text>
          <View
            style={[
              styles.countPill,
              { backgroundColor: colors.accentLight },
            ]}
          >
            <Text style={[styles.countText, { color: colors.accent }]}>
              {reminders.length}
            </Text>
          </View>
        </View>

        {reminders.map((reminder, index) => (
          <View
            key={reminder.id}
            style={[
              styles.reminderCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            {/* Day icon */}
            <View
              style={[
                styles.reminderIcon,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons
                name={DAY_ICONS[reminder.day] || "calendar-outline"}
                size={20}
                color={colors.accent}
              />
            </View>

            <View style={styles.reminderInfo}>
              <Text style={[styles.reminderDay, { color: colors.text }]}>
                {reminder.day}
              </Text>
              <Text style={[styles.reminderTime, { color: colors.subtext }]}>
                {reminder.time}
              </Text>
            </View>

            <View style={styles.reminderActions}>
              <TouchableOpacity
                onPress={() => handleEditReminder(reminder)}
                style={[
                  styles.actionCircle,
                  { backgroundColor: colors.accentLight },
                ]}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="create-outline"
                  size={16}
                  color={colors.accent}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeleteReminder(reminder)}
                style={[
                  styles.actionCircle,
                  { backgroundColor: "rgba(239, 68, 68, 0.1)" },
                ]}
                activeOpacity={0.7}
              >
                <Ionicons name="trash-outline" size={16} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {reminders.length === 0 && (
          <View style={styles.emptyState}>
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons
                name="notifications-off-outline"
                size={40}
                color={colors.accent}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No reminders yet
            </Text>
            <Text style={[styles.emptyText, { color: colors.subtext }]}>
              Set up daily reminders to receive{"\n"}inspirational quotes
            </Text>
          </View>
        )}
      </Animated.View>

      <TimePickerModal
        visible={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        onSelect={setSelectedTime}
        initialTime={selectedTime}
        colors={colors}
      />

      <EditReminderModal
        visible={!!editingReminder}
        reminder={editingReminder}
        onClose={() => setEditingReminder(null)}
        onUpdate={handleUpdateReminder}
        colors={colors}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: screenPadding.top,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["2xl"],
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    ...typography.h1,
  },
  headerBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    padding: spacing.xl,
    marginHorizontal: screenPadding.horizontal,
    marginBottom: spacing["3xl"],
    borderRadius: radius.xl,
    borderWidth: 1,
    ...shadows.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    ...typography.h3,
  },
  dayPicker: {
    marginBottom: spacing.xl,
  },
  dayButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginRight: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  dayText: {
    ...typography.labelSmall,
  },
  timeRow: {
    marginBottom: spacing.xl,
  },
  timeLabel: {
    ...typography.caption,
    marginBottom: spacing.sm,
    letterSpacing: 1.5,
    fontWeight: "600",
  },
  timeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  timeDisplayText: {
    ...typography.number,
  },
  timeIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  addButton: {
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.sm,
    ...shadows.sm,
  },
  addButtonText: {
    color: "#fff",
    ...typography.button,
  },
  sectionList: {
    paddingHorizontal: screenPadding.horizontal,
    marginBottom: spacing["4xl"],
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  countPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  countText: {
    ...typography.labelSmall,
    fontWeight: "700",
  },
  reminderCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.lg,
    borderRadius: radius.xl,
    marginBottom: spacing.md,
    borderWidth: 1,
    gap: spacing.md,
    ...shadows.sm,
  },
  reminderIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  reminderInfo: {
    flex: 1,
    gap: 2,
  },
  reminderDay: {
    ...typography.label,
  },
  reminderTime: {
    ...typography.bodySmall,
  },
  reminderActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  actionCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing["4xl"],
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: "center",
    opacity: 0.7,
  },
});
