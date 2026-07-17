import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import OnboardingOptionCard from "@/components/onboarding/OnboardingOptionCard";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const countries = [
"India",
"United States",
"United Kingdom",
"Canada",
"Australia",
"Germany",
"France",
"Spain",
"Japan",
"Brazil"];


export default function CountryScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selectedCountry, setSelectedCountry] = useState(
    profileData.country || "India"
  );

  const illustration =
  <View style={styles.illustration}>
      <View style={styles.iconRing}>
        <MaterialCommunityIcons
        name="map-marker-radius"
        size={34}
        color={colors.primary} />
      
      </View>
    </View>;


  return (
    <OnboardingStepLayout
      step={6}
      totalSteps={8}
      title="Where are you based?"
      subtitle="This helps us tailor your practice schedule and regional context."
      illustration={illustration}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("country", selectedCountry);
        navigation.navigate("Timezone");
      }}
      continueDisabled={!selectedCountry}>
      
      <Text style={styles.sectionLabel}>
        Pick the region that best matches your current location.
      </Text>
      <View style={styles.cardGrid}>
        {countries.map((country) =>
        <OnboardingOptionCard
          key={country}
          label={country}
          subtext={selectedCountry === country ? "Selected" : ""}
          icon="earth"
          selected={selectedCountry === country}
          onPress={() => setSelectedCountry(country)} />

        )}
      </View>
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
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    justifyContent: "space-between"
  }
});