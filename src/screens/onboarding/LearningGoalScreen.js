import { useAppTheme } from "@/context/ThemeContext";import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import OnboardingChoiceCard from "@/components/onboarding/OnboardingChoiceCard";
import OnboardingIllustration from "@/components/onboarding/OnboardingIllustration";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const goals = [
{
  value: "Business English",
  title: "Business English",
  description:
  "Lead meetings, emails, and workplace conversations with confidence.",
  icon: "briefcase-outline",
  accent: "primary",
  badge: "Most chosen"
},
{
  value: "Daily Communication",
  title: "Daily Communication",
  description: "Speak naturally in everyday chats and social situations.",
  icon: "chat-processing-outline",
  accent: "teal"
},
{
  value: "Travel",
  title: "Travel",
  description: "Navigate directions, bookings, and friendly local chats.",
  icon: "airplane",
  accent: "amber"
},
{
  value: "Interviews",
  title: "Interviews",
  description: "Answer with clarity and make a lasting impression.",
  icon: "account-tie",
  accent: "indigo"
},
{
  value: "Public Speaking",
  title: "Public Speaking",
  description: "Present ideas clearly, persuasively, and with impact.",
  icon: "account-voice",
  accent: "violet"
},
{
  value: "Study Abroad",
  title: "Study Abroad",
  description: "Prepare for campus life and academic conversations.",
  icon: "school-outline",
  accent: "rose"
}];


export default function LearningGoalScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selectedGoal, setSelectedGoal] = useState(
    profileData.learningGoal || "Business English"
  );

  return (
    <OnboardingStepLayout
      step={5}
      totalSteps={10}
      title="What is your main learning goal?"
      subtitle="Pick the goal that matters most for your next milestone."
      illustration={<OnboardingIllustration icon="target" label="Your focus" />}
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("learningGoal", selectedGoal);
        navigation.navigate("BiggestChallenge");
      }}
      continueDisabled={!selectedGoal}>
      
      <Text style={styles.sectionLabel}>
        FluentCore AI will personalize every lesson around this goal.
      </Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        {goals.map((goal, index) =>
        <OnboardingChoiceCard
          key={goal.value}
          index={index}
          title={goal.title}
          description={goal.description}
          icon={goal.icon}
          accent={goal.accent}
          badge={goal.badge}
          selected={selectedGoal === goal.value}
          onPress={() => setSelectedGoal(goal.value)} />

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