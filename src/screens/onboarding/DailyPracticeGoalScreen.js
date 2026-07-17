import { useAppTheme } from "@/context/ThemeContext";import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import OnboardingChoiceCard from "@/components/onboarding/OnboardingChoiceCard";
import OnboardingIllustration from "@/components/onboarding/OnboardingIllustration";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const goals = [
{
  value: "5 min",
  title: "5 min",
  description: "A tiny daily habit",
  accent: "teal"
},
{
  value: "10 min",
  title: "10 min",
  description: "Easy to keep up",
  accent: "primary",
  badge: "Popular"
},
{
  value: "15 min",
  title: "15 min",
  description: "Steady progress",
  accent: "indigo",
  badge: "Recommended"
},
{
  value: "20 min",
  title: "20 min",
  description: "Focused sessions",
  accent: "violet"
},
{
  value: "30 min",
  title: "30 min",
  description: "Real immersion",
  accent: "rose"
},
{
  value: "45 min",
  title: "45 min",
  description: "Deep practice",
  accent: "amber"
},
{
  value: "60 min",
  title: "60 min",
  description: "Mastery mode",
  accent: "primary"
}];


export default function DailyPracticeGoalScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selected, setSelected] = useState(profileData.dailyGoal || "15 min");

  return (
    <OnboardingStepLayout
      step={7}
      totalSteps={10}
      title="Daily practice goal"
      subtitle="Choose how much time you can give English each day."
      illustration={
      <OnboardingIllustration icon="clock-outline" label="Consistency wins" />
      }
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("dailyGoal", selected);
        navigation.navigate("AppTheme");
      }}
      continueDisabled={!selected}>
      
      <Text style={styles.sectionLabel}>
        Short daily sessions beat long, rare ones. You can change this later.
      </Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        <View style={styles.grid}>
          {goals.map((item, index) =>
          <OnboardingChoiceCard
            key={item.value}
            index={index}
            title={item.title}
            description={item.description}
            icon="clock-check-outline"
            accent={item.accent}
            badge={item.badge}
            compact
            selected={selected === item.value}
            onPress={() => setSelected(item.value)}
            style={styles.gridItem} />

          )}
        </View>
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
  list: { paddingBottom: spacing.xl },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  gridItem: {
    width: "47%"
  },
  spacer: { height: spacing.sm }
});