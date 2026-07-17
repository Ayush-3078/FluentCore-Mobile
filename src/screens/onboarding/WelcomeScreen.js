import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";


export default function WelcomeScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const illustration =
  <View style={styles.illustration}>
      <View style={styles.iconRing}>
        <MaterialCommunityIcons
        name="satellite-variant"
        size={32}
        color={colors.primary} />
      
      </View>
    </View>;


  return (
    <OnboardingStepLayout
      step={1}
      totalSteps={10}
      title="Welcome to FluentCore AI"
      subtitle="Complete a few simple choices so your AI coach can create a language plan that fits your goals."
      illustration={illustration}
      onContinue={() => navigation.navigate("NativeLanguage")}
      onSkip={() => navigation.navigate("FinishSetup")}>
      
      <Text style={styles.helpText}>
        Your premium setup experience is designed to feel calm, effortless, and
        beautifully guided.
      </Text>
    </OnboardingStepLayout>);

}

const useStyles = (colors) => StyleSheet.create({
  illustration: {
    alignItems: "center",
    justifyContent: "center"
  },
  iconRing: {
    width: 90,
    height: 90,
    borderRadius: 48,
    backgroundColor: "rgba(75,109,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 }
  },
  helpText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22
  }
});