import { useAppTheme } from "@/context/ThemeContext";import { useRef } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View } from
"react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, interpolate } from "react-native-reanimated";

import { radius, shadows, spacing } from "@/theme/theme";

export default function CustomButton({
  title,
  onPress,
  loading = false,
  variant = "primary",
  disabled = false,
  icon,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const isSecondary = variant === "secondary";
  const isDisabled = loading || disabled;
  const scale = useSharedValue(1);
  const shimmer = useSharedValue(0);

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 12, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
  };

  const handlePress = () => {
    if (!isDisabled) {
      shimmer.value = 0;
      shimmer.value = withTiming(1, { duration: 650 });
      onPress?.();
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(shimmer.value, [0, 1], [-220, 220]) }]
  }));

  const content = loading ?
  <ActivityIndicator color={isSecondary ? colors.primary : colors.surface} /> :

  <View style={styles.content}>
      {icon}
      <Text
      style={[
      styles.text,
      isSecondary ? styles.secondaryText : styles.primaryText]
      }>
      
        {title}
      </Text>
    </View>;


  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      android_ripple={{ color: isSecondary ? "rgba(49,87,213,0.15)" : "rgba(255,255,255,0.2)", radius: 100 }}
      style={({ pressed }) => [pressed && styles.pressedOverlay]}>
      
      <Animated.View
        style={[
        styles.button,
        isSecondary && styles.secondary,
        style,
        animatedStyle,
        isDisabled && styles.disabled]
        }>
        
        {isSecondary ?
        content :

        <LinearGradient
          colors={
          isDisabled ? ["#C7CEDB", "#B4BDCC"] : [colors.primary, "#4D86FF"]
          }
          style={styles.gradient}
          start={[0, 0]}
          end={[1, 1]}>
          
            {!isDisabled ?
          <Animated.View
            style={[styles.shimmer, shimmerStyle]}
            pointerEvents="none" /> :

          null}
            {content}
          </LinearGradient>
        }
      </Animated.View>
    </Pressable>);

}

const useStyles = (colors) => StyleSheet.create({
  button: {
    borderRadius: radius.md,
    overflow: "hidden",
    minHeight: 54,
    boxShadow: shadows.primary
  },
  gradient: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  shimmer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 120,
    backgroundColor: "rgba(255,255,255,0.35)",
    transform: [{ skewX: "-20deg" }]
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: "none",
    justifyContent: "center"
  },
  pressedOverlay: {
    opacity: 0.92
  },
  disabled: {
    opacity: 0.85
  },
  text: {
    fontSize: 16,
    fontWeight: "700"
  },
  primaryText: {
    color: colors.surface
  },
  secondaryText: {
    color: colors.primary
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs
  }
});