import { useAppTheme } from "@/context/ThemeContext";import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Loading from "@/components/Loading";
import { spacing } from "@/theme/theme";

export default function SplashScreen() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <LinearGradient colors={["#F6F8FF", "#E8EEFF"]} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>FC</Text>
        </View>
        <Text style={styles.title}>FluentCore AI</Text>
        <Text style={styles.subtitle}>Preparing your workspace</Text>
        <Loading />
      </View>
    </LinearGradient>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    flex: 1
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg
  },
  badge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: colors.primary,
    boxShadow: "0 14px 28px rgba(49, 87, 213, 0.28)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md
  },
  badgeText: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: "800"
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text
  },
  subtitle: {
    color: colors.textMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.md
  }
});