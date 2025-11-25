import { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DAYS } from "../types";

type Props = {
  visible: boolean;
  onClose: () => void;
  onConfirm: (day: string, time: string) => void;
  colors: any;
};

export const ReminderBottomSheet = ({
  visible,
  onClose,
  onConfirm,
  colors,
}: Props) => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [hours, setHours] = useState("08");
  const [minutes, setMinutes] = useState("00");

  const handleConfirm = () => {
    const h = parseInt(hours) || 0;
    const m = parseInt(minutes) || 0;
    if (h < 0 || h > 23 || m < 0 || m > 59) {
      return;
    }
    const time = `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}`;
    onConfirm(selectedDay, time);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.sheet, { backgroundColor: colors.card }]}
        >
          <View style={styles.header}>
            <View style={styles.handle} />
            <Text style={[styles.title, { color: colors.text }]}>
              Set Reminder
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={colors.subtext} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <Text style={[styles.label, { color: colors.text }]}>
              Select Day
            </Text>
            <View style={styles.daysGrid}>
              {DAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayButton,
                    { backgroundColor: colors.bg, borderColor: colors.border },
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
                      { color: colors.text },
                      selectedDay === day && { color: "#fff" },
                    ]}
                  >
                    {day.slice(0, 3)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: colors.text }]}>
              Select Time
            </Text>
            <View style={styles.timeInputs}>
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.subtext }]}>
                  Hour
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  value={hours}
                  onChangeText={setHours}
                  keyboardType="number-pad"
                  maxLength={2}
                  placeholder="08"
                  placeholderTextColor={colors.subtext}
                />
              </View>

              <Text style={[styles.separator, { color: colors.text }]}>:</Text>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.subtext }]}>
                  Minute
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  value={minutes}
                  onChangeText={setMinutes}
                  keyboardType="number-pad"
                  maxLength={2}
                  placeholder="00"
                  placeholderTextColor={colors.subtext}
                />
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.confirmButton, { backgroundColor: colors.accent }]}
              onPress={handleConfirm}
            >
              <Ionicons name="checkmark" size={24} color="#fff" />
              <Text style={styles.confirmText}>Set Reminder</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "80%",
  },
  header: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 2,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  closeButton: {
    position: "absolute",
    right: 16,
    top: 16,
    padding: 4,
  },
  content: {
    padding: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  dayButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  dayText: {
    fontSize: 14,
    fontWeight: "600",
  },
  timeInputs: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  inputGroup: {
    alignItems: "center",
  },
  inputLabel: {
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    width: 80,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  separator: {
    fontSize: 32,
    fontWeight: "bold",
    marginHorizontal: 16,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  confirmButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
