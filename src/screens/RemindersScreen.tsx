import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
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
    if (success) Alert.alert("Success", "Reminder added successfully!");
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
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ paddingBottom: 60 }}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {editingReminder ? "Edit Reminder" : "Reminders"}
        </Text>
        <Ionicons
          name={editingReminder ? "create-outline" : "notifications-outline"}
          size={30}
          color={colors.accent}
        />
      </View>

      <View
        style={[
          styles.section,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {editingReminder ? "Update Reminder" : "Add New Reminder"}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayPicker}
        >
          {DAYS.map((day) => {
            const active = selectedDay === day;
            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  { borderColor: colors.border, backgroundColor: colors.bg },
                  active && {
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
                    active && { color: "#fff" },
                  ]}
                >
                  {day.slice(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.timeRow}>
          <Text style={[styles.timeLabel, { color: colors.subtext }]}>
            Time
          </Text>
          <TouchableOpacity
            style={[
              styles.timeDisplay,
              {
                backgroundColor: colors.bg,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setShowTimePicker(true)}
          >
            <Text style={[styles.timeDisplayText, { color: colors.text }]}>
              {selectedTime}
            </Text>
            <Ionicons name="time-outline" size={26} color={colors.subtext} />
          </TouchableOpacity>
        </View>

        {editingReminder ? (
          <View style={styles.editButtons}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                { backgroundColor: colors.bg, borderColor: colors.border },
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
            <Ionicons name="add-circle-outline" size={22} color="#fff" />
            <Text style={styles.addButtonText}>Add Reminder</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.sectionList}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Active Reminders ({reminders.length})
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
              <TouchableOpacity onPress={() => handleEditReminder(reminder)}>
                <Ionicons
                  name="create-outline"
                  size={22}
                  color={colors.accent}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDelete(reminder)}>
                <Ionicons name="trash-outline" size={24} color="#ef4444" />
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
  container: { flex: 1, paddingTop: 60 },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: { fontSize: 30, fontWeight: "bold" },

  section: {
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 32,
    borderRadius: 16,
    borderWidth: 1,
  },

  sectionList: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },

  /* Days */
  dayPicker: { marginBottom: 22 },
  dayButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  dayText: { fontWeight: "600" },

  /* Time */
  timeRow: { marginBottom: 24 },
  timeLabel: { fontSize: 14, marginBottom: 8 },
  timeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  timeDisplayText: {
    fontSize: 24,
    fontWeight: "bold",
  },

  /* Buttons */
  addButton: {
    marginTop: 4,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  addButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  editButtons: { flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButton: { borderWidth: 1 },
  buttonText: { fontSize: 16, fontWeight: "600" },

  /* Cards */
  reminderCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
  },
  reminderInfo: { flex: 1 },
  reminderDay: { fontSize: 16, fontWeight: "600" },
  reminderTime: { fontSize: 14 },

  reminderActions: { flexDirection: "row", gap: 14 },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
  },
});
