import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { radius, spacing, typography } from "@/theme/theme";

export default function ErrorCard({ error, style, onRetry }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  if (!error) return null;

  const errorMessage = typeof error === "string" ? error : error.message || "An unexpected error occurred.";

  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconContainer}>
        <Ionicons name="warning" size={20} color={colors.danger} />
      </View>
      <Text style={styles.text}>{errorMessage}</Text>
      {onRetry &&
      <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      }
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.dangerSoft,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "rgba(216, 59, 97, 0.1)"
  },
  iconContainer: {
    marginRight: spacing.sm
  },
  text: {
    flex: 1,
    color: colors.danger,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    lineHeight: 20
  },
  retryButton: {
    marginLeft: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.danger,
    borderRadius: radius.sm
  },
  retryText: {
    color: colors.white,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold
  }
});