import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

import { spacing } from "@/theme/theme";

export default function OnboardingIllustration({
  icon,
  emoji,
  label,
  accent: customAccent
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const accent = customAccent || colors.primary;
  const float = useRef(new Animated.Value(0)).current;
  const ringPulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
      Animated.timing(float, {
        toValue: 1,
        duration: 2200,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true
      }),
      Animated.timing(float, {
        toValue: 0,
        duration: 2200,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true
      })]
      )
    );

    const pulseLoop = Animated.loop(
      Animated.timing(ringPulse, {
        toValue: 1,
        duration: 2800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true
      })
    );

    floatLoop.start();
    pulseLoop.start();

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
    };
  }, [float, ringPulse]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -8]
  });

  const pulseScale = ringPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.18]
  });

  const pulseOpacity = ringPulse.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.35, 0.05, 0.35]
  });

  return (
    <View style={styles.wrap}>
      <View style={styles.ringHost}>
        <Animated.View
          style={[
          styles.pulseRing,
          {
            backgroundColor: accent,
            transform: [{ scale: pulseScale }],
            opacity: pulseOpacity
          }]
          }
          pointerEvents="none" />
        
        <Animated.View
          style={[
          styles.ring,
          { backgroundColor: `${accent}1F` },
          { transform: [{ translateY }] }]
          }>
          
          <LinearGradient
            colors={[`${accent}33`, `${accent}14`]}
            style={styles.ringInner}>
            
            {emoji ?
            <Text style={styles.emoji}>{emoji}</Text> :

            <MaterialCommunityIcons name={icon} size={34} color={accent} />
            }
          </LinearGradient>
        </Animated.View>
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  wrap: {
    alignItems: "center",
    gap: spacing.sm
  },
  ringHost: {
    width: 92,
    height: 92,
    alignItems: "center",
    justifyContent: "center"
  },
  pulseRing: {
    position: "absolute",
    width: 92,
    height: 92,
    borderRadius: 46
  },
  ring: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 14px 28px rgba(24,33,58,0.10)"
  },
  ringInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center"
  },
  emoji: {
    fontSize: 38
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1
  }
});