import { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Reminder, DAYS } from "../types";
import { TimePickerModal } from "./TimePickerModal";

type Props = {
  visible: boolean;
  reminder: Reminder | null;
  onClose: () => void;
  onUpdate: (day: string, time: string) => void;
  colors: any;
};

export const EditReminderModal = ({
  visible,
  reminder,
  onClose,
  onUpdate,
  colors,
}: Props) => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [selectedTime, setSelectedTime] = useState("08:00");
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    if (reminder) {
      setSelectedDay(reminder.day);
      setSelectedTime(reminder.time);
    }
  }, [reminder]);

  const handleUpdate = () => {
    onUpdate(selectedDay, selectedTime);
  };

  if (!reminder) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: colors.card }]}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>
              Edit Reminder
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={colors.subtext} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.label, { color: colors.subtext }]}>
              Select Day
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
                      {
                        borderColor: colors.border,
                        backgroundColor: colors.bg,
                      },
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

            <Text style={[styles.label, { color: colors.subtext }]}>
              Select Time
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
          </ScrollView>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                { backgroundColor: colors.bg, borderColor: colors.border },
              ]}
              onPress={onClose}
            >
              <Text style={[styles.buttonText, { color: colors.subtext }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.accent }]}
              onPress={handleUpdate}
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color="#fff"
              />
              <Text style={[styles.buttonText, { color: "#fff" }]}>Update</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TimePickerModal
          visible={showTimePicker}
          onClose={() => setShowTimePicker(false)}
          onSelect={setSelectedTime}
          initialTime={selectedTime}
          colors={colors}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modal: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 24,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  content: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    marginBottom: 12,
    marginTop: 8,
  },
  dayPicker: {
    marginBottom: 20,
  },
  dayButton: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginRight: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  dayText: {
    fontWeight: "600",
    fontSize: 15,
  },
  timeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  timeDisplayText: {
    fontSize: 28,
    fontWeight: "bold",
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  cancelButton: {
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
