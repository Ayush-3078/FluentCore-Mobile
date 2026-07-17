import { useAppTheme } from "@/context/ThemeContext";import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { radius, animation } from "@/theme/theme";

export default function SkeletonCard({
  width = "100%",
  height = 100,
  style,
  borderRadius = radius.lg
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1,
        duration: animation.duration.loop,
        useNativeDriver: true
      }),
      Animated.timing(pulse, {
        toValue: 0,
        duration: animation.duration.loop,
        useNativeDriver: true
      })]
      )
    ).start();
  }, [pulse]);

  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7]
  });

  return (
    <Animated.View
      style={[
      styles.skeleton,
      {
        width,
        height,
        borderRadius,
        opacity
      },
      style]
      } />);


}

const useStyles = (colors) => StyleSheet.create({
  skeleton: {
    backgroundColor: colors.borderLight
  }
});