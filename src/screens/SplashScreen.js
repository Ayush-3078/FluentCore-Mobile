import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { radius, spacing } from "@/theme/theme";

export default function SplashScreen() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.hero}>
        <Text style={styles.title}>FluentCore AI</Text>
        <Text style={styles.subtitle}>
          Fast. Intelligent. Personalized language coaching.
        </Text>
      </View>
      <View style={styles.loadingBar} />
    </SafeAreaView>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: spacing.lg
  },
  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    color: colors.primary,
    fontSize: 42,
    fontWeight: "900",
    marginBottom: spacing.md
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 320
  },
  loadingBar: {
    height: 4,
    width: "100%",
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft
  }
});