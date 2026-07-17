import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

import { triggerHaptic } from "@/utils/haptics";
import { radius, shadows, spacing } from "@/theme/theme";

export default function AccentCard({
  title,
  description,
  emoji,
  selected = false,
  onPress,
  accent = "primary",
  index = 0,
  badge,
  style
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const ACCENTS = {
    primary: colors.primary,
    violet: colors.accent,
    teal: "#0FA3A3",
    amber: "#E08A1E",
    rose: "#E0547A",
    indigo: "#5B5BE0"
  };
  const accentColor = ACCENTS[accent] ?? colors.primary;

  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    const delay = index * 55;
    Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 360,
      delay,
      useNativeDriver: true
    }),
    Animated.timing(translateY, {
      toValue: 0,
      duration: 420,
      delay,
      useNativeDriver: true
    })]
    ).start();
  }, [index, opacity, translateY]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      friction: 8,
      useNativeDriver: true
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 8,
      useNativeDriver: true
    }).start();
  };

  return (
    <Pressable
      onPress={() => {
        triggerHaptic("selection");
        onPress?.();
      }}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => [style, pressed && styles.pressedHost]}>
      
      <Animated.View
        style={[
        styles.container,
        {
          opacity,
          transform: [{ translateY }, { scale }],
          borderColor: selected ? accentColor : colors.border,
          backgroundColor: selected ?
          "rgba(255,255,255,0.95)" :
          "rgba(255,255,255,0.66)",
          boxShadow: selected ?
          `0 14px 30px ${accentColor}33` :
          shadows.card
        }]
        }>
        
        {selected ?
        <View style={[styles.glow, { backgroundColor: accentColor }]} /> :
        null}

        {/* Absolutely positioned trailer elements to prevent layout shifting */}
        {badge && !selected ?
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View> :
        null}
        {selected ?
        <View style={[styles.check, { backgroundColor: accentColor }]}>
            <MaterialCommunityIcons name="check" size={15} color={colors.surface} />
          </View> :
        null}

        <View style={styles.inner}>
          <View
            style={[
            styles.iconWrap,
            selected && { backgroundColor: accentColor }]
            }>
            
            <Text style={styles.emoji}>{emoji}</Text>
          </View>
          <View style={styles.copy}>
            <Text style={[styles.title, selected && { color: accentColor }]}>
              {title}
            </Text>
            {description ?
            <Text style={styles.description}>{description}</Text> :
            null}
          </View>
        </View>
      </Animated.View>
    </Pressable>);

}

const useStyles = (colors) => StyleSheet.create({
  pressedHost: {
    opacity: 0.96
  },
  container: {
    flex: 1, // Stretch to match heights within a row
    borderRadius: radius.xl,
    borderWidth: 1.5,
    overflow: "hidden",
    justifyContent: "center"
  },
  glow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    opacity: 0.9
  },
  inner: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.sm,
    gap: spacing.md
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  emoji: {
    fontSize: 30
  },
  copy: {
    alignItems: "center",
    gap: 4
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center"
  },
  description: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center"
  },
  badge: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    zIndex: 1
  },
  badgeText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "800"
  },
  check: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1
  }
});