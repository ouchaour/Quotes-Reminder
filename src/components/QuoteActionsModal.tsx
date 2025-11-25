import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Quote } from "../types";

type Props = {
  visible: boolean;
  quote: Quote | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
  onSetReminder: () => void;
  colors: any;
};

export const QuoteActionsModal = ({
  visible,
  quote,
  isFavorite,
  onClose,
  onToggleFavorite,
  onSetReminder,
  colors,
}: Props) => {
  if (!quote) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={[styles.modal, { backgroundColor: colors.card }]}>
          <View style={styles.quotePreview}>
            <Text
              style={[styles.previewText, { color: colors.text }]}
              numberOfLines={2}
            >
              "{quote.text}"
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                { borderBottomColor: colors.border },
              ]}
              onPress={() => {
                onToggleFavorite();
                onClose();
              }}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={24}
                color={isFavorite ? colors.favorite : colors.accent}
              />
              <Text style={[styles.actionText, { color: colors.text }]}>
                {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                { borderBottomColor: colors.border },
              ]}
              onPress={() => {
                onSetReminder();
                onClose();
              }}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color={colors.accent}
              />
              <Text style={[styles.actionText, { color: colors.text }]}>
                Set Reminder
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={onClose}>
              <Ionicons
                name="close-circle-outline"
                size={24}
                color={colors.subtext}
              />
              <Text style={[styles.actionText, { color: colors.subtext }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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
  modal: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  quotePreview: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  previewText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    fontStyle: "italic",
  },
  actions: {
    paddingHorizontal: 16,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  actionText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
