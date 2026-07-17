import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

import { radius, shadows, spacing } from "@/theme/theme";

export default function OnboardingOptionCard({
  label,
  subtext,
  icon,
  selected,
  onPress,
  accent
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const [scale] = useState(() => new Animated.Value(1));

  const gradientColors = useMemo(
    () => [accent ?? colors.primary, accent ? "#FFFFFF" : "#4D86FF"],
    [accent]
  );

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
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={({ pressed }) => [
      styles.container,
      selected && styles.selected,
      pressed && styles.pressed]
      }>
      
      <Animated.View style={[styles.inner, { transform: [{ scale }] }]}>
        <View
          style={[styles.iconWrapper, selected && styles.iconWrapperSelected]}>
          
          <MaterialCommunityIcons
            name={icon ?? "sparkles"}
            size={24}
            color={selected ? colors.surface : colors.primary} />
          
        </View>
        <View style={styles.textBlock}>
          <Text style={[styles.label, selected && styles.labelSelected]}>
            {label}
          </Text>
          {subtext ? <Text style={styles.subtext}>{subtext}</Text> : null}
        </View>
        {selected ? <Text style={styles.checkmark}>✓</Text> : null}
      </Animated.View>
    </Pressable>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    minHeight: 76,
    justifyContent: "center"
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.md
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: "rgba(75,109,255,0.08)",
    boxShadow: shadows.primary
  },
  pressed: {
    opacity: 0.92
  },
  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  iconWrapperSelected: {
    backgroundColor: colors.primary
  },
  textBlock: {
    flex: 1
  },
  label: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "700"
  },
  labelSelected: {
    color: colors.primary
  },
  subtext: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.xs,
    lineHeight: 18
  },
  checkmark: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: "800"
  }
});