import { useAppTheme } from "@/context/ThemeContext";import { useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import { radius, spacing, shadows, typography, animation } from "@/theme/theme";

export default function PrimaryButton({
  title,
  onPress,
  icon,
  isLoading = false,
  disabled = false,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (disabled || isLoading) return;
    scale.value = withSpring(0.95, { damping: 12, stiffness: 200 });
  };

  const handlePressOut = () => {
    if (disabled || isLoading) return;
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
        disabled={disabled || isLoading}
        android_ripple={{ color: "rgba(255,255,255,0.2)", radius: 100 }}>
        
        <LinearGradient
          colors={
          disabled ?
          [colors.border, colors.borderLight] :
          [colors.primary, colors.primaryDark]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.container, disabled && styles.containerDisabled]}>
          
          {isLoading ?
          <View style={styles.loaderContainer}>
              <LottieView
              source={{ uri: "https://lottie.host/8c697850-8b1e-4509-9dbb-82110c7336d3/J4C0M3kZpM.json" }}
              autoPlay
              loop
              style={styles.lottie} />
            
            </View> :

          <>
              {icon && <View style={styles.iconWrapper}>{icon}</View>}
              <Text style={[styles.text, disabled && styles.textDisabled]}>
                {title}
              </Text>
            </>
          }
        </LinearGradient>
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
    boxShadow: shadows.primary
  },
  containerDisabled: {
    boxShadow: "none"
  },
  text: {
    color: colors.surface,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold
  },
  textDisabled: {
    color: colors.textMuted
  },
  iconWrapper: {
    marginRight: spacing.sm
  },
  loaderContainer: {
    height: 24,
    alignItems: "center",
    justifyContent: "center"
  },
  lottie: {
    width: 40,
    height: 40
  }
});