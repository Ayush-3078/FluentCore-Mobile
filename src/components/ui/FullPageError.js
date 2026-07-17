import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { radius, spacing, typography } from "@/theme/theme";
import PrimaryButton from "./PrimaryButton";

export default function FullPageError({ error, onRetry }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const errorMessage = typeof error === "string" ? error : error?.message || "Something went wrong. Please try again.";

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="alert-circle-outline" size={80} color={colors.danger} />
      </View>
      <Text style={styles.title}>Oops! Something went wrong.</Text>
      <Text style={styles.message}>{errorMessage}</Text>
      {onRetry &&
      <PrimaryButton
        title="Try Again"
        onPress={onRetry}
        style={styles.button} />

      }
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
    backgroundColor: colors.background
  },
  iconContainer: {
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.full
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: "center"
  },
  message: {
    fontSize: typography.sizes.md,
    color: colors.textLight,
    textAlign: "center",
    marginBottom: spacing.xl,
    lineHeight: 24
  },
  button: {
    width: "100%",
    maxWidth: 300
  }
});