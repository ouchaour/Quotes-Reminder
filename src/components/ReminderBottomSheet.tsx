import { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRef, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { DAYS } from "../types";
import { ColorPalette } from "../theme/colors";
import { typography } from "../theme/typography";
import { radius, spacing, shadows } from "../theme/spacing";

type Props = {
  visible: boolean;
  onClose: () => void;
  onConfirm: (day: string, time: string) => void;
  colors: ColorPalette;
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

  useEffect(() => {
    if (visible) {
      setSelectedDay("Monday");
      setHours("08");
      setMinutes("00");
    }
  }, [visible]);
  const slideAnim = useRef(new Animated.Value(400)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 100,
          friction: 14,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(400);
      fadeAnim.setValue(0);
    }
  }, [visible]);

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
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[styles.overlayBg, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={onClose}
        />
      </Animated.View>

      <KeyboardAvoidingView
        style={[StyleSheet.absoluteFill, { justifyContent: "flex-end" }]}
        behavior="padding"
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              shadowColor: colors.shadow,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
        {/* Handle */}
        <View
          style={[styles.handle, { backgroundColor: colors.border }]}
        />

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View
              style={[
                styles.headerIcon,
                { backgroundColor: colors.accentLight },
              ]}
            >
              <Ionicons
                name="notifications"
                size={18}
                color={colors.accent}
              />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              Set Reminder
            </Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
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

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={[styles.label, { color: colors.text }]}>
            Select Day
          </Text>
          <View style={styles.daysGrid}>
            {DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayButton,
                    {
                      backgroundColor: colors.bgAlt,
                      borderColor: colors.border,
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
              <Text style={[styles.inputLabel, { color: colors.subtext }]}>
                Minute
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
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.confirmButton, { backgroundColor: colors.accent }]}
            onPress={handleConfirm}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle" size={22} color="#fff" />
            <Text style={styles.confirmText}>Set Reminder</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  sheet: {
    width: "100%",
    borderTopLeftRadius: radius["3xl"],
    borderTopRightRadius: radius["3xl"],
    maxHeight: "80%",
    ...shadows.xl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing["2xl"],
    paddingVertical: spacing.lg,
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
  title: {
    ...typography.h3,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: spacing["2xl"],
  },
  label: {
    ...typography.label,
    marginBottom: spacing.md,
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing["2xl"],
  },
  dayButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  dayText: {
    ...typography.labelSmall,
  },
  timeInputs: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginBottom: spacing["2xl"],
    gap: spacing.sm,
  },
  inputGroup: {
    alignItems: "center",
  },
  inputLabel: {
    ...typography.caption,
    marginBottom: spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  input: {
    width: 80,
    height: 64,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    ...typography.number,
    textAlign: "center",
  },
  separatorContainer: {
    paddingBottom: spacing.lg,
  },
  separator: {
    fontSize: 32,
    fontWeight: "800",
  },
  footer: {
    padding: spacing["2xl"],
    paddingBottom: spacing["4xl"],
  },
  confirmButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    ...shadows.md,
  },
  confirmText: {
    color: "#fff",
    ...typography.button,
  },
});
