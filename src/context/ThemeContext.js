import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { Appearance, useColorScheme } from "react-native";
import { useAuth } from "./AuthContext";
import { lightColors, darkColors, typography, spacing, radius, shadows, animation } from "@/theme/theme";

const ThemeContext = createContext({
  colors: lightColors,
  typography,
  spacing,
  radius,
  shadows,
  animation,
  isDark: false,
  themePreference: "System",
  setThemePreference: (theme) => {},
});

export const ThemeProvider = ({ children }) => {
  const { user, updateLocalUser } = useAuth();
  
  // Theme preference can be "Light", "Dark", or "System"
  // We read from user.theme if available, else default to "System"
  const userTheme = user?.theme || "System";
  const [themePreference, setLocalThemePreference] = useState(userTheme);
  
  // Listen to system color scheme
  const systemColorScheme = useColorScheme();

  useEffect(() => {
    // If the user object updates with a new theme from backend, sync it
    if (user && user.theme && user.theme !== themePreference) {
      setLocalThemePreference(user.theme);
    }
  }, [user?.theme]);

  const setThemePreference = async (newTheme) => {
    setLocalThemePreference(newTheme);
    if (user) {
      // Sync with AuthContext/Storage which might sync with backend
      await updateLocalUser({ theme: newTheme });
    }
  };

  const isDark = useMemo(() => {
    if (themePreference === "Dark") return true;
    if (themePreference === "Light") return false;
    // System
    return systemColorScheme === "dark";
  }, [themePreference, systemColorScheme]);

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ colors, typography, spacing, radius, shadows, animation, isDark, themePreference, setThemePreference }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
