import { useAppTheme } from "@/context/ThemeContext";import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ShimmerBlock from "../ui/ShimmerBlock";
import { radius, spacing } from "@/theme/theme";

export default function ConversationSkeleton() {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header */}
      <View style={styles.header}>
        <ShimmerBlock width={40} height={40} borderRadius={radius.full} />
        <View style={{ flex: 1, alignItems: "center" }}>
          <ShimmerBlock width={120} height={20} style={{ marginBottom: 4 }} />
          <ShimmerBlock width={80} height={12} />
        </View>
        <ShimmerBlock width={40} height={40} borderRadius={radius.full} />
      </View>

      <View style={styles.chatArea}>
        {/* AI Message */}
        <View style={styles.aiMessage}>
          <ShimmerBlock width={36} height={36} borderRadius={18} style={{ marginRight: 8 }} />
          <View style={{ gap: 8 }}>
            <ShimmerBlock width={220} height={40} borderRadius={radius.md} />
            <ShimmerBlock width={150} height={40} borderRadius={radius.md} />
          </View>
        </View>

        {/* User Message */}
        <View style={styles.userMessage}>
          <ShimmerBlock width={200} height={60} borderRadius={radius.md} />
        </View>

        {/* AI Message */}
        <View style={styles.aiMessage}>
          <ShimmerBlock width={36} height={36} borderRadius={18} style={{ marginRight: 8 }} />
          <ShimmerBlock width={180} height={50} borderRadius={radius.md} />
        </View>
      </View>

      {/* Input Area */}
      <View style={styles.inputArea}>
        <ShimmerBlock width="80%" height={50} borderRadius={radius.full} />
        <ShimmerBlock width={50} height={50} borderRadius={radius.full} />
      </View>
    </SafeAreaView>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    backgroundColor: colors.surface
  },
  chatArea: {
    flex: 1,
    padding: spacing.md,
    gap: spacing.xl
  },
  aiMessage: {
    flexDirection: "row",
    alignItems: "flex-end"
  },
  userMessage: {
    flexDirection: "row",
    justifyContent: "flex-end"
  },
  inputArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight
  }
});