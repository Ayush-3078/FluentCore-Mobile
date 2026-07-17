import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View } from
"react-native";

import OnboardingIllustration from "@/components/onboarding/OnboardingIllustration";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { radius, shadows, spacing } from "@/theme/theme";
import { triggerHaptic } from "@/utils/haptics";

const themes = [
{
  value: "Light",
  title: "Light",
  description: "Bright, clean, and energizing.",
  emoji: "☀️",
  accent: "#E08A1E",
  badge: "Daytime",
  preview: {
    background: "#FFFFFF",
    surface: "#F3F5FC",
    bar: "#3157D5",
    text: "#172033",
    muted: "#69738A"
  }
},
{
  value: "Dark",
  title: "Dark",
  description: "Easy on the eyes at night.",
  emoji: "🌙",
  accent: "#5B5BE0",
  preview: {
    background: "#121726",
    surface: "#1E2438",
    bar: "#4D86FF",
    text: "#F2F4FB",
    muted: "#9AA3BC"
  }
},
{
  value: "System",
  title: "Follow System",
  description: "Match your device automatically.",
  emoji: "📱",
  accent: "#3157D5",
  badge: "Default",
  preview: {
    background: "split",
    light: "#FFFFFF",
    dark: "#121726",
    bar: "#3157D5"
  }
}];


function ThemePreview({ preview, selected, accent }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  if (preview.background === "split") {
    return (
      <View style={styles.previewHost}>
        <View style={styles.previewSplit}>
          <View
            style={[styles.previewHalf, { backgroundColor: preview.light }]}>
            
            <View
              style={[styles.previewBar, { backgroundColor: preview.bar }]} />
            
            <View
              style={[styles.previewBlock, { backgroundColor: "#E2E6F0" }]} />
            
            <View
              style={[styles.previewBlockShort, { backgroundColor: "#E2E6F0" }]} />
            
          </View>
          <View style={[styles.previewHalf, { backgroundColor: preview.dark }]}>
            <View
              style={[styles.previewBar, { backgroundColor: preview.bar }]} />
            
            <View
              style={[styles.previewBlock, { backgroundColor: "#2A3252" }]} />
            
            <View
              style={[styles.previewBlockShort, { backgroundColor: "#2A3252" }]} />
            
          </View>
        </View>
      </View>);

  }

  return (
    <View style={styles.previewHost}>
      <View
        style={[styles.previewCard, { backgroundColor: preview.background }]}>
        
        <View style={[styles.previewBar, { backgroundColor: preview.bar }]} />
        <View
          style={[styles.previewBlock, { backgroundColor: preview.surface }]} />
        
        <View
          style={[
          styles.previewBlockShort,
          { backgroundColor: preview.surface }]
          } />
        
      </View>
    </View>);

}

function ThemeCard({ item, index, selected, onPress }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    const delay = index * 70;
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
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    })]
    ).start();
  }, [index, opacity, translateY]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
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
        onPress();
      }}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="radio"
      accessibilityState={{ selected }}>
      
      <Animated.View
        style={[
        styles.card,
        {
          opacity,
          transform: [{ translateY }, { scale }],
          borderColor: selected ? item.accent : colors.border,
          backgroundColor: selected ?
          "rgba(255,255,255,0.95)" :
          "rgba(255,255,255,0.66)",
          boxShadow: selected ? `0 14px 30px ${item.accent}33` : shadows.card
        }]
        }>
        
        {selected ?
        <View style={[styles.glow, { backgroundColor: item.accent }]} /> :
        null}
        <View style={styles.cardInner}>
          <View style={styles.cardTop}>
            <View
              style={[
              styles.iconWrap,
              selected && { backgroundColor: item.accent }]
              }>
              
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.cardCopy}>
              <View style={styles.titleRow}>
                <Text
                  style={[styles.title, selected && { color: item.accent }]}>
                  
                  {item.title}
                </Text>
                {item.badge && !selected ?
                <View
                  style={[styles.badge, { backgroundColor: item.accent }]}>
                  
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View> :
                null}
              </View>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            {selected ?
            <View style={[styles.check, { backgroundColor: item.accent }]}>
                <MaterialCommunityIcons
                name="check"
                size={15}
                color={colors.surface} />
              
              </View> :
            null}
          </View>
          <ThemePreview
            preview={item.preview}
            selected={selected}
            accent={item.accent} />
          
        </View>
      </Animated.View>
    </Pressable>);

}

export default function AppThemeScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selected, setSelected] = useState(profileData.theme || "System");

  return (
    <OnboardingStepLayout
      step={8}
      totalSteps={10}
      title="Choose your app theme"
      subtitle="Pick the look that feels most comfortable to you."
      illustration={
      <OnboardingIllustration icon="palette-outline" label="Make it yours" />
      }
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("theme", selected);
        navigation.navigate("PreferredAccent");
      }}
      continueDisabled={!selected}>
      
      <Text style={styles.sectionLabel}>
        You can fine-tune this anytime from your profile settings.
      </Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        {themes.map((item, index) =>
        <ThemeCard
          key={item.value}
          item={item}
          index={index}
          selected={selected === item.value}
          onPress={() => setSelected(item.value)} />

        )}
        <View style={styles.spacer} />
      </ScrollView>
    </OnboardingStepLayout>);

}

const useStyles = (colors) => StyleSheet.create({
  sectionLabel: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.md
  },
  scroll: { flex: 1, minHeight: 0 },
  list: { gap: spacing.md, paddingBottom: spacing.xl },
  spacer: { height: spacing.sm },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1.5,
    overflow: "hidden"
  },
  glow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    opacity: 0.9
  },
  cardInner: {
    padding: spacing.md,
    gap: spacing.md
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  emoji: {
    fontSize: 26
  },
  cardCopy: {
    flex: 1,
    gap: 3
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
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
  description: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  previewHost: {
    alignItems: "center"
  },
  previewCard: {
    width: "100%",
    height: 86,
    borderRadius: radius.md,
    padding: spacing.sm,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: "rgba(24,33,58,0.06)"
  },
  previewSplit: {
    width: "100%",
    height: 86,
    borderRadius: radius.md,
    flexDirection: "row",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(24,33,58,0.06)"
  },
  previewHalf: {
    flex: 1,
    padding: spacing.sm,
    gap: spacing.xs
  },
  previewBar: {
    height: 10,
    width: "60%",
    borderRadius: 5
  },
  previewBlock: {
    height: 14,
    width: "85%",
    borderRadius: 6
  },
  previewBlockShort: {
    height: 14,
    width: "55%",
    borderRadius: 6
  }
});