import { useAppTheme } from "@/context/ThemeContext";import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View } from
"react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "@/components/CustomButton";
import { radius, shadows, spacing } from "@/theme/theme";
import { triggerHaptic } from "@/utils/haptics";

export default function OnboardingStepLayout({
  step,
  totalSteps,
  title,
  subtitle,
  illustration,
  children,
  onBack,
  onSkip,
  onContinue,
  continueDisabled,
  scrollContent = true,
  skipLabel = "Skip"
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const progress = step / totalSteps;

  // Card entrance animation.
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslate = useRef(new Animated.Value(22)).current;

  // Animated progress bar.
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
    Animated.timing(cardOpacity, {
      toValue: 1,
      duration: 420,
      useNativeDriver: true
    }),
    Animated.timing(cardTranslate, {
      toValue: 0,
      duration: 480,
      easing: undefined,
      useNativeDriver: true
    })]
    ).start();
  }, [cardOpacity, cardTranslate]);

  useEffect(() => {
    Animated.spring(progressAnim, {
      toValue: progress,
      friction: 8,
      tension: 50,
      useNativeDriver: false
    }).start();
  }, [progress, progressAnim]);

  const handleBack = () => {
    triggerHaptic("light");
    onBack?.();
  };

  return (
    <LinearGradient
      colors={["#F9FAFF", "#EEF2FF", "#F7F4FF"]}
      style={styles.background}>
      
      {/* Decorative gradient orbs */}
      <View style={styles.orbTop} pointerEvents="none" />
      <View style={styles.orbBottom} pointerEvents="none" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerRow}>
          <View style={styles.progressChip}>
            <Text style={styles.progressText}>
              Step {step} of {totalSteps}
            </Text>
          </View>
          {onSkip ?
          <Pressable
            onPress={onSkip}
            style={({ pressed }) => [
            styles.skipButton,
            pressed && styles.skipPressed]
            }>
            
              <Text style={styles.skipText}>{skipLabel}</Text>
            </Pressable> :
          null}
        </View>

        <Animated.View
          style={[
          styles.card,
          {
            opacity: cardOpacity,
            transform: [{ translateY: cardTranslate }]
          }]
          }>
          
          <View style={styles.cardGloss} pointerEvents="none" />

          <View style={styles.topSection}>
            {illustration}
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>

          <View style={styles.progressBarBackground}>
            <Animated.View
              style={[
              styles.progressBarFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0%", "100%"]
                })
              }]
              } />
            
          </View>

          {scrollContent ?
          <ScrollView
            style={styles.contentArea}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}>
            
              {children}
            </ScrollView> :

          <View style={[styles.contentArea, styles.fixedContent]}>
              {children}
            </View>
          }

          <View style={styles.footerRow}>
            {onBack ?
            <Pressable
              onPress={handleBack}
              style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backPressed]
              }>
              
                <Text style={styles.backText}>Back</Text>
              </Pressable> :

            <View style={styles.backButtonPlaceholder} />
            }
            <CustomButton
              title="Continue"
              onPress={onContinue}
              loading={false}
              disabled={continueDisabled}
              style={styles.continueButton} />
            
          </View>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>);

}

const useStyles = (colors) => StyleSheet.create({
  background: {
    flex: 1
  },
  orbTop: {
    position: "absolute",
    top: -120,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(75,109,255,0.14)",
    opacity: 0.9
  },
  orbBottom: {
    position: "absolute",
    bottom: -140,
    left: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(117,98,232,0.12)"
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md
  },
  progressChip: {
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(75,109,255,0.18)"
  },
  progressText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 13
  },
  skipButton: {
    padding: spacing.xs
  },
  skipPressed: {
    opacity: 0.6
  },
  skipText: {
    color: colors.textMuted,
    fontWeight: "700"
  },
  card: {
    flex: 1,
    minHeight: 0,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: radius.xl,
    padding: spacing.lg,
    boxShadow: shadows.floating,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.85)",
    overflow: "hidden"
  },
  cardGloss: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: "rgba(255,255,255,0.5)",
    opacity: 0.5
  },
  topSection: {
    gap: spacing.lg,
    marginBottom: spacing.lg
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    lineHeight: 35
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: spacing.lg
  },
  progressBarFill: {
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 999
  },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.lg
  },
  contentArea: { flex: 1, minHeight: 0 },
  fixedContent: { gap: spacing.lg },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.md,
    marginHorizontal: -spacing.lg,
    marginBottom: -spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: "rgba(255,255,255,0.96)",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    boxShadow: "0 -8px 18px rgba(24, 33, 58, 0.05)"
  },
  continueButton: { flex: 1, maxWidth: 180 },
  backButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md
  },
  backPressed: {
    opacity: 0.6
  },
  backText: {
    color: colors.textMuted,
    fontWeight: "700"
  },
  backButtonPlaceholder: {
    width: 72
  }
});