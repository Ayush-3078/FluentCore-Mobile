import { useAppTheme } from "@/context/ThemeContext";
import { StyleSheet, View, Pressable } from "react-native";
import { BlurView } from "expo-blur";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { radius, spacing, shadows } from "@/theme/theme";

export default function GlassCard({
  children,
  intensity = 50,
  tint = "light",
  style,
  hasShadow = true,
  onPress,
  ...props
}) {
  const { colors } = useAppTheme();
  const styles = useStyles(colors);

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

  const content = (
    <BlurView intensity={intensity} tint={tint} style={styles.blurContainer}>
      {children}
    </BlurView>
  );

  return (
    <Animated.View style={[styles.wrapper, hasShadow && styles.shadow, style, animatedStyle]}>
      {onPress ? (
        <Pressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={({ pressed }) => [pressed && styles.pressed]}
          {...props}>
          {content}
        </Pressable>
      ) : (
        content
      )}
    </Animated.View>
  );
}

const useStyles = (colors) => StyleSheet.create({
  wrapper: {
    borderRadius: radius.xl,
    overflow: "hidden", // Ensures blur doesn't bleed out of rounded corners
    backgroundColor: "rgba(255, 255, 255, 0.4)", // Fallback if blur fails or as base tint
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.8)"
  },
  shadow: {
    boxShadow: shadows.card
  },
  blurContainer: {
    padding: spacing.lg,
    borderRadius: radius.xl
  },
  pressed: {
    opacity: 0.92
  }
});