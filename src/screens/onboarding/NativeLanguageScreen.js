import { useAppTheme } from "@/context/ThemeContext";import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { radius, spacing } from "@/theme/theme";

const languages = [
"English",
"Hindi",
"Marathi",
"Gujarati",
"Tamil",
"Telugu",
"Kannada",
"Bengali",
"Punjabi",
"Spanish",
"French",
"German",
"Mandarin",
"Japanese"];


export default function NativeLanguageScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selectedLanguage, setSelectedLanguage] = useState(
    profileData.nativeLanguage || "English"
  );

  return (
    <OnboardingStepLayout
      step={2}
      totalSteps={10}
      title="What is your native language?"
      subtitle="Tell us where to begin so your practice plan matches your starting point."
      scrollContent={false}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("nativeLanguage", selectedLanguage);
        navigation.navigate("TargetLanguage");
      }}
      continueDisabled={!selectedLanguage}>
      
      <Text style={styles.sectionLabel}>
        Choose the language that feels most natural to you.
      </Text>
      <ScrollView
        style={styles.languageScroll}
        contentContainerStyle={styles.languageList}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>
        
        {languages.map((language) =>
        <Pressable
          key={language}
          onPress={() => setSelectedLanguage(language)}
          accessibilityRole="radio"
          accessibilityState={{ selected: selectedLanguage === language }}
          style={({ pressed }) => [
          styles.languageRow,
          selectedLanguage === language && styles.languageRowSelected,
          pressed && styles.languageRowPressed]
          }>
          
            <Text style={[styles.languageName, selectedLanguage === language && styles.languageNameSelected]}>{language}</Text>
            {selectedLanguage === language ? <Text style={styles.selectedLabel}>Selected</Text> : null}
          </Pressable>
        )}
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
  languageScroll: { flex: 1, minHeight: 0 },
  languageList: { gap: spacing.xs, paddingBottom: spacing.xl },
  languageRow: {
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  languageRowSelected: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  languageRowPressed: { opacity: 0.72 },
  languageName: { color: colors.text, fontSize: 16, fontWeight: "600" },
  languageNameSelected: { color: colors.primary, fontWeight: "800" },
  selectedLabel: { color: colors.primary, fontSize: 13, fontWeight: "800" }
});