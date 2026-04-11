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
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows } from "../theme/spacing";

type Props = {
  visible: boolean;
  reminder: Reminder | null;
  onClose: () => void;
  onUpdate: (day: string, time: string) => void;
  colors: ColorPalette;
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
        <View
          style={[
            styles.modal,
            {
              backgroundColor: colors.card,
              shadowColor: colors.shadow,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.headerIcon,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons name="create" size={18} color={colors.accent} />
              </View>
              <Text style={[styles.title, { color: colors.text }]}>
                Edit Reminder
              </Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <View
                style={[
                  styles.closeCircle,
                  { backgroundColor: colors.accentLight },
                ]}
              >
                <Ionicons name="close" size={18} color={colors.subtext} />
              </View>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.label, { color: colors.text }]}>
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

            <Text style={[styles.label, { color: colors.text }]}>
              Select Time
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
          </ScrollView>

          {/* Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                {
                  backgroundColor: colors.bgAlt,
                  borderColor: colors.border,
                },
              ]}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={[styles.buttonText, { color: colors.subtext }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.accent }]}
              onPress={handleUpdate}
              activeOpacity={0.8}
            >
              <Ionicons
                name="checkmark-circle"
                size={18}
                color="#fff"
              />
              <Text style={[styles.buttonText, { color: "#fff" }]}>
                Update
              </Text>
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
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modal: {
    borderTopLeftRadius: radius["3xl"],
    borderTopRightRadius: radius["3xl"],
    paddingTop: spacing.xl,
    paddingBottom: spacing["4xl"],
    paddingHorizontal: spacing["2xl"],
    maxHeight: "80%",
    ...shadows.xl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing["2xl"],
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  closeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h3,
  },
  content: {
    marginBottom: spacing["2xl"],
  },
  label: {
    ...typography.label,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  dayPicker: {
    marginBottom: spacing.xl,
  },
  dayButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    marginRight: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  dayText: {
    ...typography.labelSmall,
  },
  timeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.sm,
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
  buttons: {
    flexDirection: "row",
    gap: spacing.md,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.xs,
  },
  cancelButton: {
    borderWidth: 1,
  },
  buttonText: {
    ...typography.button,
  },
});
