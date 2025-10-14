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
import { LinearGradient } from "expo-linear-gradient";
import {
  KeyIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "react-native-heroicons/outline";
import { joinHousehold } from "../../src/api/HouseholdApi";
import { useAppSelector, useAppDispatch } from "../../src/redux/hooks";
import { setUser } from "../../src/redux/userSlice/userSlice";

const JoinHousePage = () => {
  const insets = useSafeAreaInsets();
  const [houseCode, setHouseCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { id, accessToken, user } = useAppSelector(
    (state) => state.userSliceReducer
  );

  const handleJoinHouse = async () => {
    if (!houseCode.trim()) {
      Alert.alert("Error", "Please enter a house code");
      return;
    }

    if (!id || !accessToken) {
      Alert.alert("Error", "You must be logged in to join a household");
      return;
    }

    setIsLoading(true);

    try {
      // Join the household using the 6-digit code
      const householdData = await joinHousehold(
        {
          householdCode: houseCode.trim(),
          userId: id,
        },
        accessToken
      );

      // Update Redux store with new household info
      dispatch(
        setUser({
          id,
          user,
          household: householdData,
          accessToken,
        })
      );

      Alert.alert(
        "Success",
        `You've successfully joined "${householdData.name}"!`,
        [
          {
            text: "OK",
            onPress: () => {
              router.replace("/(tabs)/home");
            },
          },
        ]
      );
    } catch (error) {
      console.error("Join house error:", error);
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "Failed to join house. Please check the code and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <ArrowLeftIcon size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Join House</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Icon and Title */}
        <View style={styles.iconSection}>
          <LinearGradient
            colors={["#8B5CF6", "#EC4899"]}
            style={styles.iconGradient}
          >
            <KeyIcon size={32} color="white" />
          </LinearGradient>
          <Text style={styles.title}>Join Existing House</Text>
          <Text style={styles.description}>
            Enter the house code shared by your roommate
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>House Code</Text>
            <TextInput
              style={styles.textInput}
              placeholder="000000"
              placeholderTextColor="#9CA3AF"
              value={houseCode}
              onChangeText={(text) => {
                // Only allow digits and limit to 6 characters
                const digits = text.replace(/[^0-9]/g, "");
                setHouseCode(digits.slice(0, 6));
              }}
              maxLength={6}
              keyboardType="number-pad"
              autoCorrect={false}
              textContentType="none"
            />
            <Text style={styles.helpText}>
              Ask your roommate for the house code
            </Text>
          </View>

          {/* Join Button */}
          <TouchableOpacity
            style={[
              styles.joinButton,
              (!houseCode.trim() || isLoading) && styles.joinButtonDisabled,
            ]}
            onPress={handleJoinHouse}
            disabled={!houseCode.trim() || isLoading}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#8B5CF6", "#EC4899"]}
              style={styles.buttonGradient}
            >
              {isLoading ? (
                <Text style={styles.buttonText}>Joining...</Text>
              ) : (
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonText}>Join House</Text>
                  <ArrowRightIcon size={20} color="white" />
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need help?</Text>
          <Text style={styles.helpDescription}>
            House codes are usually shared by the house creator. If you don't
            have a code, ask your roommate to create a house and share the code
            with you.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  iconSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
  formContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputContainer: {
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: "#111827",
    textAlign: "center",
    letterSpacing: 2,
    fontWeight: "600",
  },
  helpText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
  },
  joinButton: {
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  joinButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonGradient: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  helpSection: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  helpDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
});

export default JoinHousePage;
