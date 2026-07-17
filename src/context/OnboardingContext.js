import { createContext, useContext, useMemo, useState } from "react";

const defaultProfile = {
  nativeLanguage: "English",
  targetLanguage: "English",
  englishLevel: "Beginner (A1)",
  learningGoal: "Improve Speaking",
  country: "India",
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  dailyGoal: "15 min",
  preferredAccent: "American",
  practiceFrequency: "Daily",
  notifications: "Morning",
  biggestChallenge: "Speaking",
  theme: "System",
};

const OnboardingContext = createContext(null);

export const OnboardingProvider = ({ children }) => {
  const [profileData, setProfileData] = useState(defaultProfile);

  const updateProfile = (field, value) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetProfile = () => {
    setProfileData(defaultProfile);
  };

  const value = useMemo(
    () => ({ profileData, updateProfile, resetProfile }),
    [profileData],
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
