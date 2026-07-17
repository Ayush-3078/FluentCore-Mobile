import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppThemeScreen from "@/screens/onboarding/AppThemeScreen";
import BiggestChallengeScreen from "@/screens/onboarding/BiggestChallengeScreen";
import DailyPracticeGoalScreen from "@/screens/onboarding/DailyPracticeGoalScreen";
import EnglishLevelScreen from "@/screens/onboarding/EnglishLevelScreen";
import FinishSetupScreen from "@/screens/onboarding/FinishSetupScreen";
import LearningGoalScreen from "@/screens/onboarding/LearningGoalScreen";
import NativeLanguageScreen from "@/screens/onboarding/NativeLanguageScreen";
import PreferredAccentScreen from "@/screens/onboarding/PreferredAccentScreen";
import TargetLanguageScreen from "@/screens/onboarding/TargetLanguageScreen";
import WelcomeScreen from "@/screens/onboarding/WelcomeScreen";

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="NativeLanguage" component={NativeLanguageScreen} />
      <Stack.Screen name="TargetLanguage" component={TargetLanguageScreen} />
      <Stack.Screen name="EnglishLevel" component={EnglishLevelScreen} />
      <Stack.Screen name="LearningGoal" component={LearningGoalScreen} />
      <Stack.Screen name="BiggestChallenge" component={BiggestChallengeScreen} />
      <Stack.Screen name="DailyPracticeGoal" component={DailyPracticeGoalScreen} />
      <Stack.Screen name="AppTheme" component={AppThemeScreen} />
      <Stack.Screen name="PreferredAccent" component={PreferredAccentScreen} />
      <Stack.Screen name="FinishSetup" component={FinishSetupScreen} />
    </Stack.Navigator>
  );
}
