import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ShimmerBlock from "../ui/ShimmerBlock";
import { radius, spacing } from "@/theme/theme";

export default function DashboardSkeleton() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        {/* Top Header */}
        <View style={styles.headerRow}>
          <View>
            <ShimmerBlock width={120} height={14} style={{ marginBottom: 8 }} />
            <ShimmerBlock width={220} height={32} />
          </View>
          <ShimmerBlock width={48} height={48} borderRadius={radius.full} />
        </View>

        {/* Badges */}
        <View style={styles.badgeRow}>
          <ShimmerBlock width={100} height={32} borderRadius={radius.full} />
          <ShimmerBlock width={130} height={32} borderRadius={radius.full} />
        </View>

        {/* Hero Card */}
        <ShimmerBlock width="100%" height={240} borderRadius={radius.xl} style={{ marginTop: spacing.xl }} />

        {/* Continue Learning */}
        <ShimmerBlock width="100%" height={120} borderRadius={radius.xl} style={{ marginTop: spacing.lg }} />

        {/* Daily Activities Title & Grid */}
        <ShimmerBlock width={150} height={24} style={{ marginTop: spacing.xl, marginBottom: spacing.md }} />
        
        <View style={styles.grid}>
          <ShimmerBlock width="47%" height={140} borderRadius={radius.xl} />
          <ShimmerBlock width="47%" height={140} borderRadius={radius.xl} />
          <ShimmerBlock width="47%" height={140} borderRadius={radius.xl} />
          <ShimmerBlock width="47%" height={140} borderRadius={radius.xl} />
        </View>
      </View>
    </SafeAreaView>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: spacing.lg
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end"
  },
  badgeRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    justifyContent: "space-between"
  }
});