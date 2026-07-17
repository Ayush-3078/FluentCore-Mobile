import { useAppTheme } from "@/context/ThemeContext";import { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GlassCard from "./GlassCard";
import { radius, spacing, typography, animation } from "@/theme/theme";

export default function ProgressCard({
  title,
  subtitle,
  percentage = 0,
  gradientColors: customGradientColors,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const gradientColors = customGradientColors || [colors.primary, colors.accent];
  const animatedWidth = useRef(new Animated.Value(0)).current;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const id = animatedWidth.addListener(({ value }) => {
      setDisplayValue(Math.round(value));
    });

    Animated.timing(animatedWidth, {
      toValue: percentage,
      duration: 1500,
      easing: Easing.out(Easing.exp),
      useNativeDriver: false
    }).start();

    return () => animatedWidth.removeListener(id);
  }, [percentage]);

  const widthStyle = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"]
  });

  return (
    <GlassCard style={style} intensity={40} tint="light">
      <View style={styles.header}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        <Text style={styles.percentageText}>{displayValue}%</Text>
      </View>
      
      <View style={styles.track}>
        <Animated.View style={[styles.fillWrapper, { width: widthStyle }]}>
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.fill} />
          
        </Animated.View>
      </View>
    </GlassCard>);

}

const useStyles = (colors) => StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: spacing.md
  },
  textContainer: {
    flex: 1
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    marginTop: 2
  },
  percentageText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
    color: colors.primary
  },
  track: {
    height: 12,
    backgroundColor: colors.borderLight,
    borderRadius: radius.full,
    overflow: "hidden"
  },
  fillWrapper: {
    height: "100%",
    borderRadius: radius.full,
    overflow: "hidden"
  },
  fill: {
    flex: 1
  }
});