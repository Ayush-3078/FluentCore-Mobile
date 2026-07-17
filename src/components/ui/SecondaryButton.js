import { useAppTheme } from "@/context/ThemeContext";import { useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { radius, spacing, typography } from "@/theme/theme";

export default function SecondaryButton({
  title,
  onPress,
  icon,
  disabled = false,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (disabled) return;
    scale.value = withSpring(0.96, { damping: 12, stiffness: 200 });
  };

  const handlePressOut = () => {
    if (disabled) return;
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Animated.View style={[styles.wrapper, animatedStyle, style]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={disabled}
        android_ripple={{ color: "rgba(49,87,213,0.15)", radius: 100 }}
        style={({ pressed }) => [
        styles.container,
        pressed && !disabled && styles.containerPressed,
        disabled && styles.containerDisabled]
        }>
        
        {icon && <View style={styles.iconWrapper}>{icon}</View>}
        <Text style={[styles.text, disabled && styles.textDisabled]}>
          {title}
        </Text>
      </Pressable>
    </Animated.View>);

}

const useStyles = (colors) => StyleSheet.create({
  wrapper: {
    width: "100%"
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft
  },
  containerPressed: {
    backgroundColor: colors.borderLight
  },
  containerDisabled: {
    backgroundColor: colors.borderLight,
    opacity: 0.6
  },
  text: {
    color: colors.primary,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold
  },
  textDisabled: {
    color: colors.textMuted
  },
  iconWrapper: {
    marginRight: spacing.sm
  }
});