import { useAppTheme } from "@/context/ThemeContext";import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "@/components/CustomButton";

import PremiumCard from "@/components/ui/PremiumCard";
import ScreenContainer from "@/components/ui/ScreenContainer";
import ProfileSkeleton from "@/components/skeletons/ProfileSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { getUserId, useAuth } from "@/context/AuthContext";
import { radius, spacing } from "@/theme/theme";

function DetailRow({ icon, label, value }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}><Ionicons name={icon} size={18} color={colors.primary} /></View>
      <View style={styles.detailCopy}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue} selectable>{value || "Not set"}</Text>
      </View>
    </View>);

}

export default function ProfileScreen() {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { user, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Simulate data fetching to demonstrate the premium skeleton
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  const name = user?.firstName ? `${user.firstName} ${user.lastName || ""}`.trim() : user?.email || "Your profile";
  const initial = name.charAt(0).toUpperCase();

  return (
    <ScreenContainer backgroundColors={["#F7F8FF", "#EEF2FF"]} contentStyle={styles.content}>
      <View style={styles.header}><Text style={styles.eyebrow}>Account</Text><Text style={styles.headerTitle}>Your profile</Text></View>
      <PremiumCard style={styles.profileCard} borderColor="rgba(49,87,213,0.12)">
        <View style={styles.identityRow}>
          <View style={styles.avatar}><Text style={styles.initial}>{initial}</Text></View>
          <View style={styles.identityCopy}><Text style={styles.name}>{name}</Text><Text style={styles.email} selectable>{user?.email || "Email pending"}</Text></View>
          <View style={[styles.status, user?.profileCompleted ? styles.complete : styles.pending]}><Text style={styles.statusText}>{user?.profileCompleted ? "Active" : "Setup"}</Text></View>
        </View>
      </PremiumCard>
      <PremiumCard style={styles.detailsCard} borderColor={colors.border}>
        <Text style={styles.sectionTitle}>Learning profile</Text>
        <DetailRow icon="person-outline" label="User ID" value={getUserId(user)?.toString()} />
        <DetailRow icon="school-outline" label="English level" value={user?.englishLevel} />
        <DetailRow icon="flag-outline" label="Learning goal" value={user?.learningGoal} />
        <DetailRow icon="globe-outline" label="Target language" value={user?.targetLanguage} />
      </PremiumCard>
      
      <View style={styles.sectionContainer}>
        <Text style={[styles.sectionTitle, { marginLeft: spacing.xs }]}>Achievements</Text>
        <EmptyState
          icon="trophy-outline"
          title="No achievements yet"
          description="Reach milestones and complete streaks to earn premium badges." />
        
      </View>

      <CustomButton title="Sign out" variant="secondary" icon={<Ionicons name="log-out-outline" size={18} color={colors.primary} />} onPress={logout} />
    </ScreenContainer>);

}

const useStyles = (colors) => StyleSheet.create({
  content: { paddingTop: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xxxl },
  header: { gap: spacing.xxs }, eyebrow: { color: colors.primary, fontSize: 12, fontWeight: "800", letterSpacing: 1.2, textTransform: "uppercase" },
  headerTitle: { color: colors.text, fontSize: 30, fontWeight: "800", letterSpacing: -0.6 },
  profileCard: { minHeight: 0 }, identityRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  avatar: { width: 58, height: 58, borderRadius: 20, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }, initial: { color: colors.surface, fontSize: 24, fontWeight: "800" },
  identityCopy: { flex: 1, gap: spacing.xxs }, name: { color: colors.text, fontSize: 18, fontWeight: "800" }, email: { color: colors.textMuted, fontSize: 13 },
  status: { paddingHorizontal: spacing.xs, paddingVertical: 6, borderRadius: radius.full }, complete: { backgroundColor: "#E3F7EF" }, pending: { backgroundColor: "#FFF4E2" }, statusText: { color: colors.success, fontSize: 12, fontWeight: "800" },
  detailsCard: { minHeight: 0 }, sectionTitle: { color: colors.text, fontSize: 17, fontWeight: "800", marginBottom: spacing.xs },
  sectionContainer: { gap: spacing.xs },
  detailRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xs, borderTopWidth: 1, borderTopColor: colors.surfaceSoft }, detailIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" }, detailCopy: { flex: 1, gap: 2 }, detailLabel: { color: colors.textMuted, fontSize: 12, fontWeight: "700" }, detailValue: { color: colors.text, fontSize: 14, fontWeight: "700" }
});