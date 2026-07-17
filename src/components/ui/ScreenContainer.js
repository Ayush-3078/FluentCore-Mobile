import { spacing } from "@/theme/theme";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenContainer({
  children,
  header,
  footer,
  contentStyle,
  style,
  backgroundColors = ["#F7F9FF", "#EEF2FF"]
}) {
  return (
    <LinearGradient colors={backgroundColors} style={[styles.root, style]}>
      <SafeAreaView style={styles.safeArea}>
        {header}
        <ScrollView
          contentContainerStyle={[styles.contentContainer, contentStyle]}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}>
          
          {children}
        </ScrollView>
        {footer}
      </SafeAreaView>
    </LinearGradient>);

}

const useStyles = (colors) => StyleSheet.create({
  root: {
    flex: 1
  },
  safeArea: {
    flex: 1
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg
  }
});