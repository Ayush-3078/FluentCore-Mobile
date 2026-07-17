import { useAppTheme } from "@/context/ThemeContext";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { radius, spacing, shadows } from "@/theme/theme";

export default function GradientCard({
  children,
  colors = ["#3157D5", "#7562E8"],
  style,
  contentStyle,
  hasShadow = true
}) {
  const { colors: themeColors } = useAppTheme();
  const styles = useStyles(themeColors);
  return (
    <View style={[styles.wrapper, hasShadow && styles.shadow, style]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, contentStyle]}>
        
        {children}
      </LinearGradient>
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  wrapper: {
    borderRadius: radius.xl,
    overflow: "hidden"
  },
  shadow: {
    boxShadow: shadows.primary
  },
  gradient: {
    padding: spacing.xl,
    borderRadius: radius.xl
  }
});