import { useAppTheme } from "@/context/ThemeContext";import { ActivityIndicator, StyleSheet, Text, View } from "react-native";



export default function Loading({ label = "Loading…" }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <View style={styles.container}>
      <View style={styles.indicator}><ActivityIndicator color={colors.primary} size="large" /></View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20, gap: 12
  },
  indicator: { width: 56, height: 56, borderRadius: 18, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  label: { color: colors.textMuted, fontSize: 14, fontWeight: "600" }
});