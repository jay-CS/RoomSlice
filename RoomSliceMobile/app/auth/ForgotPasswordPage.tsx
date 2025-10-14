import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { EnvelopeIcon, HomeIcon } from "react-native-heroicons/outline";
import { forgotPassword } from "../../src/api/UserApi";

interface FormErrors {
  email?: string;
  general?: string;
}

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailInstructionsFailed, setEmailInstructionsFailed] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendResetInstructions = async () => {
    if (isLoading) return;

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});
    setEmailInstructionsFailed(false);

    try {
      const response = await forgotPassword(email);
      if (response) {
        setEmailSent(true);
      } else {
        setEmailInstructionsFailed(true);
      }
    } catch (error) {
      setEmailInstructionsFailed(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSignIn = () => {
    router.back();
  };

  const isFormValid = email.trim() !== "" && Object.keys(errors).length === 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.scrollContent}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <HomeIcon size={32} color="#3B82F6" />
          </View>
          <Text style={styles.appName}>RoommateApp</Text>
        </View>

        {/* Forgot Password Card */}
        <View style={styles.forgotPasswordCard}>
          <Text style={styles.cardTitle}>Forgot Password</Text>
          <Text style={styles.instructionsText}>
            No worries! Enter your email and we'll send you reset instructions.
          </Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <EnvelopeIcon
                size={20}
                color="#6B7280"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Enter your email address"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors((prev) => {
                      const { email, ...rest } = prev;
                      return rest;
                    });
                  }
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!emailSent}
              />
            </View>
            {emailInstructionsFailed && (
              <Text style={styles.errorText}>
                Email instructions failed. Please try again.
              </Text>
            )}
            {emailSent && (
              <Text style={styles.errorText}>
                Email instructions sent. Please check your email.
              </Text>
            )}
          </View>

          {/* General Error */}
          {errors.general && (
            <View style={styles.generalErrorContainer}>
              <Text style={styles.generalErrorText}>{errors.general}</Text>
            </View>
          )}

          {/* Send Reset Instructions Button */}
          <TouchableOpacity
            style={[
              styles.sendButton,
              (!isFormValid || emailSent) && styles.sendButtonDisabled,
            ]}
            onPress={handleSendResetInstructions}
            disabled={!isFormValid || isLoading || emailSent}
          >
            <Text
              style={[
                styles.sendButtonText,
                (!isFormValid || emailSent) && styles.sendButtonTextDisabled,
              ]}
            >
              {isLoading
                ? "Sending..."
                : emailSent
                ? "Instructions Sent"
                : "Send Reset Instructions"}
            </Text>
          </TouchableOpacity>

          {/* Back to Sign In Link */}
          <View style={styles.backToSignInContainer}>
            <Text style={styles.backToSignInText}>
              Remember your password?{" "}
            </Text>
            <TouchableOpacity onPress={handleBackToSignIn}>
              <Text style={styles.backToSignInLink}>Back to sign in</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer Text */}
        <Text style={styles.footerText}>
          If you don't have an account, you can sign up from the sign in page.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1D4ED8",
  },
  forgotPasswordCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
    textAlign: "center",
  },
  instructionsText: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 4,
  },
  generalErrorContainer: {
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  generalErrorText: {
    color: "#DC2626",
    fontSize: 14,
    textAlign: "center",
  },
  sendButton: {
    backgroundColor: "#A78BFA",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  sendButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  sendButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  sendButtonTextDisabled: {
    color: "#6B7280",
  },
  backToSignInContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  backToSignInText: {
    color: "#6B7280",
    fontSize: 14,
  },
  backToSignInLink: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "600",
  },
  footerText: {
    color: "#6B7280",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 16,
  },
});

export default ForgotPasswordPage;
