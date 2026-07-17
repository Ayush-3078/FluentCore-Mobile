import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

import { triggerHaptic } from "@/utils/haptics";
import { radius, shadows, spacing } from "@/theme/theme";

export default function OnboardingChoiceCard({
  title,
  description,
  icon,
  emoji,
  selected = false,
  onPress,
  accent = "primary",
  index = 0,
  badge,
  style,
  compact = false
}) {
  const { colors } = useAppTheme();
  const styles = useStyles(colors);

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
      style={({ pressed }) => [pressed && styles.pressedHost]}>
      
      <Animated.View
        style={[
        styles.container,
        style,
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
        <View
          style={[styles.inner, compact && styles.innerCompact]}>
          
          <View
            style={[
            styles.iconWrap,
            compact && styles.iconWrapCompact,
            selected && { backgroundColor: accentColor }]
            }>
            
            {emoji ?
            <Text style={[styles.emoji, compact && styles.emojiCompact]}>
                {emoji}
              </Text> :

            <MaterialCommunityIcons
              name={icon}
              size={compact ? 26 : 24}
              color={selected ? colors.surface : accentColor} />

            }
          </View>
          <View style={[styles.copy, compact && styles.copyCompact]}>
            <Text style={[styles.title, selected && { color: accentColor }]}>
              {title}
            </Text>
            {description ?
            <Text style={[styles.description, compact && styles.descriptionCompact]}>
                {description}
              </Text> :
            null}
          </View>
          <View style={styles.trailer}>
            {badge && !selected ?
            <View style={[styles.badge, { backgroundColor: accentColor }]}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View> :
            null}
            {selected ?
            <View
              style={[styles.check, { backgroundColor: accentColor }]}>
              
                <MaterialCommunityIcons
                name="check"
                size={15}
                color={colors.surface} />
              
              </View> :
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
    borderRadius: radius.xl,
    borderWidth: 1.5,
    overflow: "hidden",
    minHeight: 82,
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
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.md
  },
  innerCompact: {
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: spacing.lg,
    gap: spacing.sm
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  iconWrapCompact: {
    width: 56,
    height: 56,
    borderRadius: 18
  },
  emoji: {
    fontSize: 26
  },
  emojiCompact: {
    fontSize: 30
  },
  copy: {
    flex: 1,
    gap: 3
  },
  copyCompact: {
    flex: 0,
    alignItems: "center",
    gap: 4
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  description: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18
  },
  descriptionCompact: {
    textAlign: "center",
    lineHeight: 16
  },
  trailer: {
    alignItems: "flex-end",
    justifyContent: "center"
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full
  },
  badgeText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "800"
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  }
});