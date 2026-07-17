import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { radius, spacing } from "@/theme/theme";

const levels = [
{ value: "Beginner (A1)", title: "Beginner", description: "Just starting out with English." },
{ value: "Elementary (A2)", title: "Elementary", description: "Can use everyday words and phrases." },
{ value: "Intermediate (B1)", title: "Intermediate", description: "Can hold conversations on familiar topics." },
{ value: "Upper-intermediate (B2)", title: "Upper intermediate", description: "Can speak with growing confidence and detail." },
{ value: "Advanced (C1)", title: "Advanced", description: "Comfortable with complex conversations." },
{ value: "Proficient (C2)", title: "Fluent", description: "Communicates naturally in almost any situation." }];


export default function EnglishLevelScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selectedLevel, setSelectedLevel] = useState(
    profileData.englishLevel || "Intermediate (B1)"
  );

  const illustration =
  <View style={styles.illustration}>
      <View style={styles.iconRing}>
        <MaterialCommunityIcons
        name="chart-line"
        size={34}
        color={colors.primary} />
      
      </View>
    </View>;


  return (
    <OnboardingStepLayout
      step={4}
      totalSteps={10}
      title="What is your English level?"
      subtitle="Select the level that best matches your current speaking and reading."
      illustration={illustration}
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("englishLevel", selectedLevel);
        navigation.navigate("LearningGoal");
      }}
      continueDisabled={!selectedLevel}>
      
      <Text style={styles.sectionLabel}>
        Choose the path that matches your fluency today.
      </Text>
      <ScrollView
        style={styles.levelScroll}
        contentContainerStyle={styles.levelList}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        {levels.map((level) =>
        <Pressable
          key={level.value}
          onPress={() => setSelectedLevel(level.value)}
          accessibilityRole="radio"
          accessibilityState={{ selected: selectedLevel === level.value }}
          style={({ pressed }) => [
          styles.levelCard,
          selectedLevel === level.value && styles.levelCardSelected,
          pressed && styles.levelCardPressed]
          }>
          
            <View style={styles.levelCopy}>
              <Text style={[styles.levelTitle, selectedLevel === level.value && styles.levelTitleSelected]}>{level.title}</Text>
              <Text style={styles.levelDescription}>{level.description}</Text>
            </View>
            {selectedLevel === level.value ? <Text style={styles.selectedLabel}>Selected</Text> : null}
          </Pressable>
        )}
      </ScrollView>
    </OnboardingStepLayout>);

}

const useStyles = (colors) => StyleSheet.create({
  illustration: {
    alignItems: "center"
  },
  iconRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(75,109,255,0.14)",
    alignItems: "center",
    justifyContent: "center"
  },
  sectionLabel: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.md
  },
  levelScroll: { flex: 1, minHeight: 0 },
  levelList: { gap: spacing.xs, paddingBottom: spacing.xl },
  levelCard: {
    minHeight: 78,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  levelCardSelected: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  levelCardPressed: { opacity: 0.72 },
  levelCopy: { flex: 1, gap: 3 },
  levelTitle: { color: colors.text, fontSize: 16, fontWeight: "800" },
  levelTitleSelected: { color: colors.primary },
  levelDescription: { color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  selectedLabel: { color: colors.primary, fontSize: 13, fontWeight: "800" }
});