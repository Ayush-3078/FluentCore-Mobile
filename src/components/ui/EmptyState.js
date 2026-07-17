import { useAppTheme } from "@/context/ThemeContext";import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PrimaryButton from "./PrimaryButton";
import { radius, spacing, typography, animation } from "@/theme/theme";

export default function EmptyState({
  icon = "folder-open-outline",
  title = "No Data Found",
  description = "There is currently nothing to display here.",
  actionText,
  onAction,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
      Animated.timing(floatAnim, {
        toValue: -8, // Float up by 8px
        duration: animation.duration.loop,
        useNativeDriver: true
      }),
      Animated.timing(floatAnim, {
        toValue: 0, // Back to original position
        duration: animation.duration.loop,
        useNativeDriver: true
      })]
      )
    ).start();
  }, [floatAnim]);

  return (
    <View style={[styles.container, style]}>
      <Animated.View style={[styles.iconContainer, { transform: [{ translateY: floatAnim }] }]}>
        <Ionicons name={icon} size={48} color={colors.primary} />
      </Animated.View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      
      {actionText && onAction &&
      <View style={styles.buttonContainer}>
          <PrimaryButton title={actionText} onPress={onAction} />
        </View>
      }
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
    textAlign: "center"
  },
  description: {
    fontSize: typography.sizes.md,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: spacing.lg,
    lineHeight: 22
  },
  buttonContainer: {
    width: "100%",
    maxWidth: 250
  }
});