import { PaperProvider } from "react-native-paper";

import ErrorBoundary from "@/components/ErrorBoundary";
import { AuthProvider } from "@/context/AuthContext";
import { OnboardingProvider } from "@/context/OnboardingContext";
import { SnackbarProvider } from "@/context/SnackbarContext";
import { ThemeProvider } from "@/context/ThemeContext";
import AppNavigator from "@/navigation/AppNavigator";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider>
          <PaperProvider>
            <SnackbarProvider>
              <OnboardingProvider>
                <AppNavigator />
              </OnboardingProvider>
            </SnackbarProvider>
          </PaperProvider>
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
