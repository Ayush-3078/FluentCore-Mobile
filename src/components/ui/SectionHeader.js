import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { spacing, typography } from "@/theme/theme";

export default function SectionHeader({ title, subtitle, actionText, onActionPress, style }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <View style={[styles.container, style]}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      
      {actionText &&
      <Pressable
        onPress={onActionPress}
        style={({ pressed }) => [
        styles.actionButton,
        pressed && styles.actionButtonPressed]
        }>
        
          <Text style={styles.actionText}>{actionText}</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.primary} />
        </Pressable>
      }
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: spacing.md
  },
  textContainer: {
    flex: 1
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
    color: colors.text,
    letterSpacing: -0.5
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginTop: spacing.xxs
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.xxs,
    paddingLeft: spacing.md
  },
  actionButtonPressed: {
    opacity: 0.7
  },
  actionText: {
    fontSize: typography.sizes.md,
    color: colors.primary,
    fontWeight: typography.weights.semibold,
    marginRight: 2
  }
});