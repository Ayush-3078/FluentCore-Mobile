import { useAppTheme } from "@/context/ThemeContext";import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View } from
"react-native";
import { useState } from "react";

import { radius, spacing } from "@/theme/theme";

export default function CustomInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  autoCorrect = false,
  returnKeyType = "done",
  leftIcon,
  rightIcon,
  onRightIconPress,
  error
}) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputContainer, focused && styles.focused, error && styles.inputError]}>
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          returnKeyType={returnKeyType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)} />
        
        {rightIcon ?
        <Pressable style={styles.icon} onPress={onRightIconPress}>
            {rightIcon}
          </Pressable> :
        null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>);

}

const useStyles = (colors) => StyleSheet.create({
  wrapper: {
    gap: spacing.xs
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    minHeight: 56
  },
  focused: {
    borderColor: colors.primary,
    boxShadow: "0 0 0 3px rgba(49, 87, 213, 0.12)"
  },
  inputError: {
    borderColor: colors.danger
  },
  icon: {
    marginRight: spacing.sm
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    paddingVertical: spacing.sm
  },
  error: { color: colors.danger, fontSize: 12, fontWeight: "600" }
});