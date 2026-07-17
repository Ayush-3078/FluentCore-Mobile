import { useAppTheme } from "@/context/ThemeContext";import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import OnboardingOptionCard from "@/components/onboarding/OnboardingOptionCard";
import OnboardingStepLayout from "@/components/onboarding/OnboardingStepLayout";
import { useOnboarding } from "@/context/OnboardingContext";
import { spacing } from "@/theme/theme";

const timezones = [
"UTC",
"America/New_York",
"America/Los_Angeles",
"Europe/London",
"Europe/Berlin",
"Asia/Kolkata",
"Asia/Tokyo",
"Australia/Sydney"];


export default function TimezoneScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { profileData, updateProfile } = useOnboarding();
  const [selectedTimezone, setSelectedTimezone] = useState(
    profileData.timezone || "UTC"
  );

  const illustration =
  <View style={styles.illustration}>
      <View style={styles.iconRing}>
        <MaterialCommunityIcons
        name="clock-outline"
        size={34}
        color={colors.primary} />
      
      </View>
    </View>;


  return (
    <OnboardingStepLayout
      step={7}
      totalSteps={8}
      title="Choose your timezone"
      subtitle="Select the timezone that matches your location for better reminders."
      illustration={illustration}
      onBack={() => navigation.goBack()}
      onSkip={() => navigation.navigate("FinishSetup")}
      onContinue={() => {
        updateProfile("timezone", selectedTimezone);
        navigation.navigate("FinishSetup");
      }}
      continueDisabled={!selectedTimezone}>
      
      <Text style={styles.sectionLabel}>
        This helps FluentCore AI schedule practice when you are most alert.
      </Text>
      <View style={styles.cardGrid}>
        {timezones.map((timezone) =>
        <OnboardingOptionCard
          key={timezone}
          label={timezone}
          subtext={selectedTimezone === timezone ? "Selected" : ""}
          icon="clock-time-four-outline"
          selected={selectedTimezone === timezone}
          onPress={() => setSelectedTimezone(timezone)} />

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