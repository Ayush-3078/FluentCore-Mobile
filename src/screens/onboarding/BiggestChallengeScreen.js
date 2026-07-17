import { useAppTheme } from "@/context/ThemeContext";import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import OnboardingChoiceCard from "@/components/onboarding/OnboardingChoiceCard";
import OnboardingIllustration from "@/components/onboarding/OnboardingIllustration";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const challenges = [
{
  value: "Speaking",
  title: "Speaking",
  description: "Finding the right words in real-time conversations.",
  icon: "microphone-outline",
  accent: "primary",
  badge: "Popular"
},
{
  value: "Grammar",
  title: "Grammar",
  description: "Building correct, natural sentence structure.",
  icon: "book-open-page-variant-outline",
  accent: "indigo"
},
{
  value: "Pronunciation",
  title: "Pronunciation",
  description: "Sounding clear, natural, and easy to understand.",
  icon: "wave",
  accent: "teal"
},
{
  value: "Listening",
  title: "Listening",
  description: "Catching fast speech and unfamiliar accents.",
  icon: "ear-hearing",
  accent: "violet"
},
{
  value: "Vocabulary",
  title: "Vocabulary",
  description: "Growing everyday and topic-specific words.",
  icon: "book-alphabet",
  accent: "amber"
},
{
  value: "Confidence",
  title: "Confidence",
  description: "Feeling calm and sure every time you speak.",
  icon: "heart",
  accent: "rose"
}];


export default function BiggestChallengeScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selected, setSelected] = useState(
    profileData.biggestChallenge || "Speaking"
  );

  return (
    <OnboardingStepLayout
      step={6}
      totalSteps={10}
      title="Your biggest challenge?"
      subtitle="We will design practice that targets exactly this."
      illustration={
      <OnboardingIllustration
        icon="shield-star-outline"
        label="We've got you" />

      }
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("biggestChallenge", selected);
        navigation.navigate("DailyPracticeGoal");
      }}
      continueDisabled={!selected}>
      
      <Text style={styles.sectionLabel}>
        Be honest — your AI coach adapts to the hard parts.
      </Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        {challenges.map((item, index) =>
        <OnboardingChoiceCard
          key={item.value}
          index={index}
          title={item.title}
          description={item.description}
          icon={item.icon}
          accent={item.accent}
          badge={item.badge}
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
  spacer: { height: spacing.sm }
});