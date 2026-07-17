import { useAppTheme } from "@/context/ThemeContext";import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import AccentCard from "@/components/onboarding/AccentCard";
import OnboardingIllustration from "@/components/onboarding/OnboardingIllustration";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const accents = [
{
  value: "American",
  title: "American",
  description: "United States",
  emoji: "🇺🇸",
  accent: "primary",
  badge: "Popular"
},
{
  value: "British",
  title: "British",
  description: "United Kingdom",
  emoji: "🇬🇧",
  accent: "indigo"
},
{
  value: "Australian",
  title: "Australian",
  description: "Australia",
  emoji: "🇦🇺",
  accent: "amber"
},
{
  value: "Indian",
  title: "Indian",
  description: "India",
  emoji: "🇮🇳",
  accent: "teal"
}];


export default function PreferredAccentScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selected, setSelected] = useState(
    profileData.preferredAccent || "American"
  );

  return (
    <OnboardingStepLayout
      step={9}
      totalSteps={10}
      title="Preferred accent"
      subtitle="Which English accent do you want to learn with?"
      illustration={
      <OnboardingIllustration icon="translate" label="Your coach's voice" />
      }
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("preferredAccent", selected);
        navigation.navigate("FinishSetup");
      }}
      continueDisabled={!selected}>
      
      <Text style={styles.sectionLabel}>
        Your AI coach will mirror this accent in lessons and feedback.
      </Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        <View style={styles.grid}>
          {accents.map((item, index) =>
          <AccentCard
            key={item.value}
            index={index}
            title={item.title}
            description={item.description}
            emoji={item.emoji}
            accent={item.accent}
            badge={item.badge}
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
    flex: 1,
    minWidth: "45%"
  },
  spacer: { height: spacing.sm }
});