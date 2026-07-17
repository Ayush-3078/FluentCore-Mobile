import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View } from "react-native";
import { radius, spacing, typography } from "@/theme/theme";

export default function UserHeader({ user, dateText, extraContent, style }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const firstName = user?.firstName || user?.email?.split("@")[0] || "Learner";
  const initial = firstName[0]?.toUpperCase() || "L";

  return (
    <View style={[styles.container, style]}>
      <View style={styles.textContainer}>
        {dateText && <Text style={styles.dateLabel}>{dateText}</Text>}
        <Text style={styles.greeting}>
          Good Morning, <Text style={styles.name}>{firstName}</Text>
        </Text>
      </View>
      <View style={styles.rightContainer}>
        {extraContent}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
      </View>
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm
  },
  textContainer: {
    flex: 1
  },
  dateLabel: {
    color: colors.textMuted,
    fontSize: typography.sizes.xs,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: typography.weights.semibold,
    marginBottom: spacing.xxs
  },
  greeting: {
    color: colors.textSubtle,
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.medium,
    letterSpacing: -0.5
  },
  name: {
    color: colors.text,
    fontWeight: typography.weights.heavy
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.surface
  },
  avatarText: {
    color: colors.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold
  }
});