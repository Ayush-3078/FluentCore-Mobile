import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ShimmerBlock from "../ui/ShimmerBlock";
import { radius, spacing } from "@/theme/theme";

export default function ProfileSkeleton() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        {/* Title */}
        <ShimmerBlock width={80} height={14} style={{ marginBottom: 6 }} />
        <ShimmerBlock width={180} height={36} style={{ marginBottom: spacing.lg }} />

        {/* Profile Card */}
        <View style={styles.card}>
          <View style={styles.identityRow}>
            <ShimmerBlock width={58} height={58} borderRadius={20} />
            <View style={{ flex: 1, gap: 8, paddingLeft: 12 }}>
              <ShimmerBlock width="60%" height={20} />
              <ShimmerBlock width="40%" height={16} />
            </View>
            <ShimmerBlock width={60} height={28} borderRadius={radius.full} />
          </View>
        </View>

        {/* Details Card */}
        <View style={[styles.card, { marginTop: spacing.md }]}>
          <ShimmerBlock width={140} height={24} style={{ marginBottom: spacing.lg }} />
          
          {[1, 2, 3, 4].map((i) =>
          <View key={i} style={styles.detailRow}>
              <ShimmerBlock width={36} height={36} borderRadius={12} />
              <View style={{ flex: 1, gap: 6, paddingLeft: 12 }}>
                <ShimmerBlock width="30%" height={12} />
                <ShimmerBlock width="50%" height={16} />
              </View>
            </View>
          )}
        </View>
        
        {/* Button */}
        <ShimmerBlock width="100%" height={56} borderRadius={radius.full} style={{ marginTop: spacing.xl }} />
      </View>
    </SafeAreaView>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundSoft
  },
  content: {
    padding: spacing.lg
  },
  card: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    boxShadow: "0 4px 12px rgba(24, 33, 58, 0.04)"
  },
  identityRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight
  }
});