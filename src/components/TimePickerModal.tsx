import { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows } from "../theme/spacing";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (time: string) => void;
  initialTime?: string;
  colors: ColorPalette;
};

export const TimePickerModal = ({
  visible,
  onClose,
  onSelect,
  initialTime = "08:00",
  colors,
}: Props) => {
  const [hours, setHours] = useState(initialTime.split(":")[0]);
  const [minutes, setMinutes] = useState(initialTime.split(":")[1]);

  useEffect(() => {
    if (visible) {
      setHours(initialTime.split(":")[0]);
      setMinutes(initialTime.split(":")[1]);
    }
  }, [visible, initialTime]);

  const handleConfirm = () => {
    const h = parseInt(hours) || 0;
    const m = parseInt(minutes) || 0;
    if (h < 0 || h > 23 || m < 0 || m > 59) {
      return;
    }
    const time = `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}`;
    onSelect(time);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <KeyboardAvoidingView 
        style={styles.overlay}
        behavior="padding"
      >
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
            <View
              style={[
                styles.headerIcon,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons name="time" size={20} color={colors.accent} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              Select Time
            </Text>
          </View>

          {/* Time inputs */}
          <View style={styles.timeInputs}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.subtext }]}>
                HOUR
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgAlt,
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

            <View style={styles.separatorContainer}>
              <Text style={[styles.separator, { color: colors.accent }]}>
                :
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.subtext }]}>
                MINUTE
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgAlt,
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

          {/* Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity
              style={[
                styles.button,
                {
                  backgroundColor: colors.bgAlt,
                  borderColor: colors.border,
                  borderWidth: 1,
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
              style={[
                styles.button,
                { backgroundColor: colors.accent },
              ]}
              onPress={handleConfirm}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark" size={18} color="#fff" />
              <Text style={[styles.buttonText, { color: "#fff" }]}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "85%",
    borderRadius: radius["2xl"],
    padding: spacing["2xl"],
    ...shadows.xl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing["2xl"],
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.h3,
  },
  timeInputs: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginBottom: spacing["3xl"],
    gap: spacing.sm,
  },
  inputGroup: {
    alignItems: "center",
  },
  label: {
    ...typography.caption,
    marginBottom: spacing.sm,
    letterSpacing: 1.5,
    fontWeight: "600",
  },
  input: {
    width: 84,
    height: 68,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    ...typography.number,
    textAlign: "center",
  },
  separatorContainer: {
    paddingBottom: spacing.xl,
  },
  separator: {
    fontSize: 32,
    fontWeight: "800",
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
  buttonText: {
    ...typography.button,
  },
});
