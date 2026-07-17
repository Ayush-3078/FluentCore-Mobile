import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ShimmerBlock from "../ui/ShimmerBlock";
import { radius, spacing } from "@/theme/theme";

export default function LessonSkeleton() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        {/* Progress Bar Header */}
        <View style={styles.header}>
          <ShimmerBlock width={40} height={40} borderRadius={radius.full} />
          <ShimmerBlock width="70%" height={12} borderRadius={radius.full} style={{ marginHorizontal: 16 }} />
          <ShimmerBlock width={40} height={40} borderRadius={radius.full} />
        </View>

        {/* Question Area */}
        <ShimmerBlock width="80%" height={32} style={{ marginTop: spacing.xl, marginBottom: spacing.xxl }} />

        {/* Media Block (Image or Video) */}
        <ShimmerBlock width="100%" height={200} borderRadius={radius.lg} style={{ marginBottom: spacing.xl }} />

        {/* Options */}
        <View style={styles.options}>
          {[1, 2, 3, 4].map((i) =>
          <ShimmerBlock key={i} width="100%" height={60} borderRadius={radius.md} />
          )}
        </View>
        
        <View style={{ flex: 1 }} />
        
        {/* Bottom Button */}
        <ShimmerBlock width="100%" height={56} borderRadius={radius.full} style={{ marginTop: spacing.xl }} />
      </View>
    </SafeAreaView>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface
  },
  content: {
    flex: 1,
    padding: spacing.lg
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  options: {
    gap: spacing.md
  }
});