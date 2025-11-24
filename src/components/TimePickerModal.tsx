import { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (time: string) => void;
  initialTime?: string;
  colors: any;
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
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: colors.card }]}>
          <Text style={[styles.title, { color: colors.text }]}>
            Select Time
          </Text>

          <View style={styles.timeInputs}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.subtext }]}>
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
              <Text style={[styles.label, { color: colors.subtext }]}>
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

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.bg }]}
              onPress={onClose}
            >
              <Text style={[styles.buttonText, { color: colors.subtext }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.accent }]}
              onPress={handleConfirm}
            >
              <Text style={[styles.buttonText, { color: "#fff" }]}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "85%",
    borderRadius: 20,
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  timeInputs: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
  },
  inputGroup: {
    alignItems: "center",
  },
  label: {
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
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
