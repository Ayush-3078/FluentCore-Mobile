import { useAppTheme } from "@/context/ThemeContext";import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Snackbar } from "react-native-paper";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable, ScrollView,
  StyleSheet,
  Text,
  View } from
"react-native";

import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { radius, shadows, spacing } from "@/theme/theme";

export default function RegisterScreen({ navigation }) {const { colors } = useAppTheme();const styles = useStyles(colors);
  const { register, setUser, loading: authLoading, error, setError } = useAuth();
  const [successVisible, setSuccessVisible] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: ""
    }
  });

  const onSubmit = async ({ firstName, lastName, email, password }) => {
    if (
    !firstName.trim() ||
    !lastName.trim() ||
    !email.trim() ||
    !password.trim())
    {
      setError(
        "Please provide your first name, last name, email, and password."
      );
      return;
    }

    try {
      const newUser = await register({ firstName, lastName, email, password }, false);
      setRegisteredUser(newUser);
      setSuccessVisible(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to create your account right now."
      );
    }
  };

  const handleSnackbarDismiss = () => {
    setSuccessVisible(false);
    if (registeredUser) {
      setUser(registeredUser);
    }
  };

  if (authLoading) {
    return <Loading />;
  }

  return (
    <LinearGradient colors={["#F7F9FF", "#E9EEFF", "#F8F5FF"]} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}>
        
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <View style={styles.brandMark}><Ionicons name="sparkles" size={18} color={colors.surface} /></View>
            <Pressable onPress={() => navigation.goBack()} style={styles.closeButton}>
              <Ionicons name="close" size={20} color={colors.text} />
            </Pressable>
          </View>
          <Text style={styles.eyebrow}>FluentCore AI</Text><Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>
            Set up your profile and get started in minutes.
          </Text>

          <View style={styles.form}>
            <Controller
                control={control}
                name="firstName"
                render={({ field }) =>
                <CustomInput
                  label="First name"
                  placeholder="Sachin"
                  value={field.value}
                  onChangeText={field.onChange} />

                } />
              
            <Controller
                control={control}
                name="lastName"
                render={({ field }) =>
                <CustomInput
                  label="Last name"
                  placeholder="Patil"
                  value={field.value}
                  onChangeText={field.onChange} />

                } />
              
            <Controller
                control={control}
                name="email"
                render={({ field }) =>
                <CustomInput
                  label="Email"
                  placeholder="your@email.com"
                  value={field.value}
                  onChangeText={field.onChange}
                  autoCapitalize="none"
                  keyboardType="email-address" />

                } />
              
            <Controller
                control={control}
                name="password"
                render={({ field }) =>
                <CustomInput
                  label="Password"
                  placeholder="Secure password"
                  value={field.value}
                  onChangeText={field.onChange}
                  secureTextEntry />

                } />
              

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <CustomButton
                title="Create account"
                loading={isSubmitting}
                onPress={handleSubmit(onSubmit)} />
              
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Text
                style={styles.link}
                onPress={() => navigation.navigate("Login")}>
                
              Sign in
            </Text>
          </View>
        </View></ScrollView>
      </KeyboardAvoidingView>
      <Snackbar
        visible={successVisible}
        onDismiss={handleSnackbarDismiss}
        duration={1500}
        style={styles.snackbar}>
        
        Account has been created! Navigating...
      </Snackbar>
    </LinearGradient>);

}

const useStyles = (colors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    flex: 1
  },
  container: {
    flex: 1,
    flex: 1
  },
  scroll: { flexGrow: 1, justifyContent: "center", padding: spacing.lg },
  brandMark: { width: 38, height: 38, borderRadius: 13, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  closeButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surfaceSoft, alignItems: "center", justifyContent: "center" },
  modalCard: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: radius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.85)",
    boxShadow: shadows.floating
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md
  },
  header: {
    marginBottom: spacing.xl
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: spacing.xs
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
    marginBottom: spacing.sm
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    lineHeight: 22
  },
  form: {
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1, borderColor: colors.surfaceSoft
  },
  error: {
    color: colors.danger,
    fontSize: 13
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: spacing.lg,
    gap: spacing.xs
  },
  footerText: {
    color: colors.textMuted
  },
  link: {
    color: colors.primary,
    fontWeight: "700"
  },
  snackbar: {
    backgroundColor: colors.success
  }
});