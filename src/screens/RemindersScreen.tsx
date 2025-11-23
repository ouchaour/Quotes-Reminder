import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Reminder, DAYS } from "../types";
import { TimePickerModal } from "../components/TimePickerModal";

type Props = {
  reminders: Reminder[];
  onAdd: (day: string, time: string) => Promise<boolean>;
  onUpdate: (id: string, day: string, time: string) => Promise<boolean>;
  onDelete: (reminder: Reminder) => void;
  colors: any;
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

  const handleAddReminder = async () => {
    const success = await onAdd(selectedDay, selectedTime);
    if (success) {
      Alert.alert("Success", "Reminder added successfully!");
    }
  };

  const handleEditReminder = (reminder: Reminder) => {
    setEditingReminder(reminder);
    setSelectedDay(reminder.day);
    setSelectedTime(reminder.time);
  };

  const handleUpdateReminder = async () => {
    if (!editingReminder) return;
    const success = await onUpdate(
      editingReminder.id,
      selectedDay,
      selectedTime
    );
    if (success) {
      Alert.alert("Success", "Reminder updated successfully!");
      setEditingReminder(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingReminder(null);
    setSelectedDay("Monday");
    setSelectedTime("08:00");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {editingReminder ? "✏️ Edit Reminder" : "⏰ Reminders"}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {editingReminder ? "Update Reminder" : "Add New Reminder"}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayPicker}
        >
          {DAYS.map((day) => (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayButton,
                { backgroundColor: colors.card, borderColor: colors.border },
                selectedDay === day && {
                  backgroundColor: colors.accent,
                  borderColor: colors.accent,
                },
              ]}
              onPress={() => setSelectedDay(day)}
            >
              <Text
                style={[
                  styles.dayText,
                  { color: colors.subtext },
                  selectedDay === day && { color: "#fff" },
                ]}
              >
                {day.slice(0, 3)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.timeRow}>
          <Text style={[styles.timeLabel, { color: colors.subtext }]}>
            Time:
          </Text>
          <TouchableOpacity
            style={[
              styles.timeDisplay,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            onPress={() => setShowTimePicker(true)}
          >
            <Text style={[styles.timeDisplayText, { color: colors.text }]}>
              {selectedTime}
            </Text>
            <Text style={styles.clockIcon}>🕐</Text>
          </TouchableOpacity>
        </View>

        {editingReminder ? (
          <View style={styles.editButtons}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              onPress={handleCancelEdit}
            >
              <Text style={[styles.buttonText, { color: colors.subtext }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.accent }]}
              onPress={handleUpdateReminder}
            >
              <Text style={[styles.buttonText, { color: "#fff" }]}>Update</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.accent }]}
            onPress={handleAddReminder}
          >
            <Text style={styles.addButtonText}>+ Add Reminder</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Active ({reminders.length})
        </Text>
        {reminders.map((reminder) => (
          <View
            key={reminder.id}
            style={[
              styles.reminderCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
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
                style={styles.actionButton}
              >
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onDelete(reminder)}
                style={styles.actionButton}
              >
                <Text style={styles.deleteButton}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        {reminders.length === 0 && (
          <Text style={[styles.emptyText, { color: colors.subtext }]}>
            No reminders yet
          </Text>
        )}
      </View>

      <TimePickerModal
        visible={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        onSelect={setSelectedTime}
        initialTime={selectedTime}
        colors={colors}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  dayPicker: {
    marginBottom: 20,
  },
  dayButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  dayText: {
    fontWeight: "600",
  },
  timeRow: {
    marginBottom: 20,
  },
  timeLabel: {
    fontSize: 14,
    marginBottom: 12,
  },
  timeDisplay: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  timeDisplayText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  clockIcon: {
    fontSize: 24,
  },
  addButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  editButtons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  reminderCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  reminderInfo: {
    flex: 1,
  },
  reminderDay: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  reminderTime: {
    fontSize: 14,
  },
  reminderActions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  editIcon: {
    fontSize: 20,
  },
  deleteButton: {
    color: "#ef4444",
    fontSize: 24,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 32,
    fontSize: 14,
  },
});
