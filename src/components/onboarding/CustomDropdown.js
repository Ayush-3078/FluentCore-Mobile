import { useAppTheme } from "@/context/ThemeContext";import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, View } from "react-native";

import { radius, spacing } from "@/theme/theme";

export default function CustomDropdown({
  label,
  value,
  options,
  onValueChange
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={value}
          onValueChange={onValueChange}
          style={styles.picker}>
          
          {options.map((option) =>
          <Picker.Item key={option} label={option} value={option} />
          )}
        </Picker>
      </View>
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
    marginBottom: spacing.md
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted
  },
  pickerContainer: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden"
  },
  picker: {
    color: colors.text
  }
});