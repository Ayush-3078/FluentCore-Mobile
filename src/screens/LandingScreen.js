import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View } from "react-native";

import CustomButton from "@/components/CustomButton";
import PremiumCard from "@/components/ui/PremiumCard";
import ScreenContainer from "@/components/ui/ScreenContainer";
import { radius, spacing } from "@/theme/theme";

export default function LandingScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <ScreenContainer backgroundColors={["#F3F7FF", "#E7EEFF"]}>
      <PremiumCard style={styles.heroCard} borderColor="rgba(75,109,255,0.18)">
        <Text style={styles.label}>Premium language coaching</Text>
        <Text style={styles.headline}>FluentCore AI</Text>
        <Text style={styles.subheadline}>
          Personalized language learning, confidence building, and daily
          practice in one elegant experience.
        </Text>
        <Text style={styles.description}>
          Start with fast onboarding, save your profile, and unlock AI-driven
          lessons tailored to your goals.
        </Text>
        <View style={styles.buttonRow}>
          <CustomButton
            title="Sign in"
            onPress={() => navigation.navigate("Login")} />
          
          <CustomButton
            title="Create account"
            variant="secondary"
            onPress={() => navigation.navigate("Register")} />
          
        </View>
      </PremiumCard>

      <PremiumCard
        style={styles.footerCard}
        borderColor="rgba(255,255,255,0.9)">
        
        <Text style={styles.footerTitle}>Already have an account?</Text>
        <Text
          style={styles.footerAction}
          onPress={() => navigation.navigate("Login")}>
          
          Sign in
        </Text>
      </PremiumCard>
    </ScreenContainer>);

}

const useStyles = (colors) => StyleSheet.create({
  heroCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: radius.xl,
    padding: spacing.xl,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.75)"
  },
  label: {
    color: colors.accent,
    fontWeight: "700",
    marginBottom: spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontSize: 13
  },
  headline: {
    color: colors.text,
    fontSize: 38,
    fontWeight: "900",
    lineHeight: 44,
    marginBottom: spacing.md
  },
  subheadline: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: spacing.md,
    lineHeight: 26
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: spacing.xl
  },
  footerCard: {
    padding: spacing.lg,
    alignItems: "center"
  },
  footerTitle: {
    color: colors.textMuted,
    fontSize: 15,
    marginBottom: spacing.sm
  },
  footerAction: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 16
  },
  buttonRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg
  }
});