import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import Toast from "react-native-root-toast";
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

  const handleCopy = async () => {
    await Clipboard.setStringAsync(`"${quote.text}" — ${quote.author}`);

    Toast.show("Copied to clipboard!", {
    duration: Toast.durations.SHORT,
    position: Toast.positions.BOTTOM,
    shadow: true,
    animation: true,
    backgroundColor: colors.subtext,
    textColor: colors.text,
    opacity: 0.9,
    containerStyle: { borderRadius: 12, paddingHorizontal: 18, paddingVertical: 10 },
  });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <></>
      </Pressable>

      <View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.card,
            shadowColor: colors.text,
          },
        ]}
      >
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Ionicons name="close" size={26} color={colors.close} />
        </TouchableOpacity>

        <View style={styles.previewContainer}>
          <Text
           style={[styles.previewText, { color: colors.text }]}>
            "{quote.text}"
          </Text>

          <Text
            style={[styles.previewAuthor, { color: colors.subtext }]}
          >
            — {quote.author}
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.action, { borderColor: colors.border }]}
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
            style={[styles.action, { borderColor: colors.border }]}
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

          <TouchableOpacity
            style={[styles.action, { borderColor: colors.border }]}
            onPress={handleCopy}
          >
            <Ionicons
              name="copy-outline"
              size={24}
              color={colors.accent}
            />
            <Text style={[styles.actionText, { color: colors.text }]}>
              Copy Quote
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
  },

  sheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 14,
  },

  closeButton: {
    position: "absolute",
    top: 14,
    right: 14,
    padding: 2,
  },

  previewContainer: {
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 24,
  },

  previewText: {
    fontSize: 17,
    textAlign: "center",
    lineHeight: 26,
    fontStyle: "italic",
    marginBottom: 6,
  },

  previewAuthor: {
    fontSize: 14,
    opacity: 0.9,
  },

  actions: {
    marginTop: 8,
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 18,
  },

  actionText: {
    fontSize: 17,
  },
});
