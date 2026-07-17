import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

import { authApi } from "@/api/client";
import CustomButton from "@/components/CustomButton";
import Confetti from "@/components/onboarding/Confetti";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { getUserId, useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import { radius, shadows, spacing } from "@/theme/theme";
import { triggerHaptic } from "@/utils/haptics";

const toMinutes = (value) => {
  const parsed = parseInt(String(value).replace(/\D/g, ""), 10);
  return Number.isFinite(parsed) ? parsed : 15;
};

function SuccessHero() {const { colors } = useAppTheme();const styles = useStyles(colors);
  const ringScale = useRef(new Animated.Value(0)).current;
  const ringOpacity = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
    Animated.timing(ringScale, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.back(1.6)),
      useNativeDriver: true
    }),
    Animated.timing(ringOpacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true
    })]
    ).start();

    Animated.spring(checkScale, {
      toValue: 1,
      friction: 6,
      tension: 60,
      delay: 320,
      useNativeDriver: true
    }).start();

    const floatLoop = Animated.loop(
      Animated.sequence([
      Animated.timing(float, {
        toValue: 1,
        duration: 2400,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true
      }),
      Animated.timing(float, {
        toValue: 0,
        duration: 2400,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true
      })]
      )
    );
    floatLoop.start();
    return () => floatLoop.stop();
  }, [ringScale, ringOpacity, checkScale, float]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -6]
  });

  return (
    <View style={styles.heroHost}>
      <Animated.View
        style={[
        styles.heroRing,
        {
          opacity: ringOpacity,
          transform: [{ scale: ringScale }, { translateY }]
        }]
        }>
        
        <LinearGradient
          colors={["#3157D5", "#7562E8"]}
          style={styles.heroGradient}
          start={[0, 0]}
          end={[1, 1]}>
          
          <Animated.View
            style={[styles.heroCheck, { transform: [{ scale: checkScale }] }]}>
            
            <MaterialCommunityIcons
              name="check-bold"
              size={44}
              color={colors.surface} />
            
          </Animated.View>
        </LinearGradient>
      </Animated.View>
      <View style={styles.sparkleRow} pointerEvents="none">
        <MaterialCommunityIcons
          name="star-four"
          size={16}
          color="#E08A1E"
          style={styles.sparkleA} />
        
        <MaterialCommunityIcons
          name="star-four"
          size={12}
          color="#7562E8"
          style={styles.sparkleB} />
        
        <MaterialCommunityIcons
          name="star-four"
          size={14}
          color="#0FA3A3"
          style={styles.sparkleC} />
        
      </View>
    </View>);

}

function SummaryRow({ row, index }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(-14)).current;

  useEffect(() => {
    const delay = 360 + index * 70;
    Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 360,
      delay,
      useNativeDriver: true
    }),
    Animated.timing(translateX, {
      toValue: 0,
      duration: 420,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    })]
    ).start();
  }, [index, opacity, translateX]);

  return (
    <Animated.View
      style={[styles.row, { opacity: opacity, transform: [{ translateX }] }]}>
      
      <View style={styles.rowIcon}>
        <MaterialCommunityIcons
          name={row.icon}
          size={18}
          color={colors.primary} />
        
      </View>
      <Text style={styles.rowLabel}>{row.label}</Text>
      <Text style={styles.rowValue} numberOfLines={1}>
        {row.value}
      </Text>
    </Animated.View>);

}

export default function FinishSetupScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { user, updateLocalUser } = useAuth();
  const { profileData, resetProfile } = useOnboarding();
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const summaryOpacity = useRef(new Animated.Value(0)).current;
  const summaryTranslate = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
    Animated.timing(summaryOpacity, {
      toValue: 1,
      duration: 520,
      delay: 220,
      useNativeDriver: true
    }),
    Animated.timing(summaryTranslate, {
      toValue: 0,
      duration: 560,
      delay: 220,
      useNativeDriver: true
    })]
    ).start();
  }, [summaryOpacity, summaryTranslate]);

  const fullName = `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();
  const displayName = fullName || "Language Explorer";

  const rows = [
  { icon: "account-circle-outline", label: "Name", value: displayName },
  {
    icon: "translate-variant",
    label: "Native language",
    value: profileData.nativeLanguage
  },
  {
    icon: "flag-variant",
    label: "Target language",
    value: profileData.targetLanguage
  },
  {
    icon: "chart-line",
    label: "English level",
    value: profileData.englishLevel
  },
  { icon: "target", label: "Learning goal", value: profileData.learningGoal },
  {
    icon: "shield-star-outline",
    label: "Biggest challenge",
    value: profileData.biggestChallenge
  },
  {
    icon: "clock-check-outline",
    label: "Daily goal",
    value: profileData.dailyGoal
  },
  {
    icon: "microphone-variant",
    label: "Preferred accent",
    value: profileData.preferredAccent
  },
  { icon: "palette-outline", label: "Theme", value: profileData.theme }];


  const finishOnboarding = async () => {
    try {
      setSubmitError("");
      setLoading(true);

      const currentUserId = getUserId(user);
      if (!currentUserId) {
        throw new Error(
          "Unable to complete onboarding because the user ID is missing."
        );
      }

      const payload = {
        nativeLanguage: profileData.nativeLanguage,
        targetLanguage: profileData.targetLanguage,
        englishLevel: profileData.englishLevel,
        learningGoal: profileData.learningGoal,
        country: profileData.country,
        timezone: profileData.timezone,
        biggestChallenge: profileData.biggestChallenge,
        dailyGoalMinutes: toMinutes(profileData.dailyGoal),
        preferredAccent: profileData.preferredAccent
      };

      await authApi.updateUser(currentUserId, payload);
      await updateLocalUser({ ...payload, profileCompleted: true });

      triggerHaptic("success");

      const parentNavigation = navigation.getParent();
      const resetTarget = parentNavigation ?? navigation;
      resetTarget.reset({
        index: 0,
        routes: [{ name: "Main" }]
      });

      resetProfile();
    } catch (err) {
      const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to complete onboarding.";
      console.warn("Failed to complete onboarding", err);
      setSubmitError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <OnboardingStepLayout
      step={10}
      totalSteps={10}
      title="You're all set!"
      subtitle="Here is your personalized FluentCore AI plan."
      illustration={<SuccessHero />}
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onContinue={finishOnboarding}
      continueDisabled={loading}
      skipLabel="">
      
      <View style={styles.confettiHost}>
        <Confetti active={!loading} />
      </View>

      <Animated.View
        style={[
        styles.summary,
        {
          opacity: summaryOpacity,
          transform: [{ translateY: summaryTranslate }]
        }]
        }>
        
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryTitle}>Your learning plan</Text>
          <View style={styles.readyBadge}>
            <MaterialCommunityIcons
              name="check-circle"
              size={14}
              color={colors.surface} />
            
            <Text style={styles.readyBadgeText}>Ready</Text>
          </View>
        </View>
        {rows.map((row, index) =>
        <SummaryRow key={row.label} row={row} index={index} />
        )}
      </Animated.View>

      {submitError ? <Text style={styles.error}>{submitError}</Text> : null}

      <CustomButton
        title="Start Learning"
        onPress={finishOnboarding}
        loading={loading}
        icon={
        <MaterialCommunityIcons
          name="rocket-launch"
          size={20}
          color={colors.surface} />

        }
        style={styles.startButton} />
      
    </OnboardingStepLayout>);

}

const useStyles = (colors) => StyleSheet.create({
  confettiHost: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 420,
    zIndex: 5,
    pointerEvents: "none"
  },
  heroHost: {
    alignItems: "center",
    justifyContent: "center",
    width: 120,
    height: 120
  },
  heroRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 4,
    boxShadow: "0 18px 36px rgba(49,87,213,0.35)"
  },
  heroGradient: {
    flex: 1,
    borderRadius: 46,
    alignItems: "center",
    justifyContent: "center"
  },
  heroCheck: {
    alignItems: "center",
    justifyContent: "center"
  },
  sparkleRow: {
    position: "absolute",
    width: 120,
    height: 120
  },
  sparkleA: {
    position: "absolute",
    top: 6,
    left: 4
  },
  sparkleB: {
    position: "absolute",
    top: 14,
    right: 2
  },
  sparkleC: {
    position: "absolute",
    bottom: 8,
    right: 10
  },
  summary: {
    backgroundColor: "rgba(255,255,255,0.82)",
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    boxShadow: shadows.card,
    marginBottom: spacing.md
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: spacing.xs,
    marginBottom: spacing.xxs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  readyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full
  },
  readyBadgeText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "800"
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xs
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center"
  },
  rowLabel: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "700"
  },
  rowValue: {
    flex: 1.1,
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
    textAlign: "right"
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    marginBottom: spacing.sm
  },
  startButton: {
    minHeight: 58
  }
});