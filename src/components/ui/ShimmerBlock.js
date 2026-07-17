import { useAppTheme } from "@/context/ThemeContext";import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { radius, animation } from "@/theme/theme";

export default function ShimmerBlock({
  width,
  height,
  style,
  borderRadius = radius.md
}) {const { colors } = useAppTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: animation.duration.loop,
        useNativeDriver: true
      })
    ).start();
  }, [animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-300, 300] // Moves the gradient horizontally
  });

  return (
    <View style={[{ width, height, borderRadius, overflow: "hidden", backgroundColor: colors.borderLight }, style]}>
      <Animated.View style={[StyleSheet.absoluteFillObject, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={[
          "rgba(255, 255, 255, 0)",
          "rgba(255, 255, 255, 0.6)",
          "rgba(255, 255, 255, 0)"]
          }
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFillObject} />
        
      </Animated.View>
    </View>);

}