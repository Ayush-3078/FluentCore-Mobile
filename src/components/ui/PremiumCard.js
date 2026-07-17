import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";

import { radius, shadows, spacing } from "@/theme/theme";

export default function PremiumCard({
  children,
  style,
  gradientColors = ["#FFFFFF", "#F8F9FF"],
  borderColor = "transparent",
  onPress,
  ...props
}) {
  const scale = useSharedValue(1);

  const handlePressIn = (e) => {
    if (onPress) scale.value = withSpring(0.98, { damping: 15, stiffness: 250 });
    props.onPressIn?.(e);
  };

  const handlePressOut = (e) => {
    if (onPress) scale.value = withSpring(1, { damping: 15, stiffness: 250 });
    props.onPressOut?.(e);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Animated.View style={[styles.card, style, { borderColor }, animatedStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [onPress && pressed && styles.pressed]}
        {...props}>
        <LinearGradient colors={gradientColors} style={styles.inner}>
          {children}
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const useStyles = (colors) => StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    overflow: "hidden",
    boxShadow: shadows.card
  },
  inner: {
    padding: spacing.lg,
    gap: spacing.sm,
    minHeight: 120
  },
  pressed: {
    opacity: 0.92
  }
});