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
  HomeIcon,
  ArrowLeftIcon,
  CheckIcon,
} from "react-native-heroicons/outline";
import { createHousehold } from "../../src/api/HouseholdApi";
import { useAppSelector, useAppDispatch } from "../../src/redux/hooks";
import { setUser } from "../../src/redux/userSlice/userSlice";

const CreateHousePage = () => {
  const insets = useSafeAreaInsets();
  const [houseName, setHouseName] = useState("");
  const [householdCode, setHouseholdCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { id, accessToken, user, household } = useAppSelector(
    (state) => state.userSliceReducer
  );

  // Generate a random 6-digit code when component mounts
  React.useEffect(() => {
    const generateCode = () => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setHouseholdCode(code);
    };
    generateCode();
  }, []);

  const handleCreateHouse = async () => {
    if (!houseName.trim()) {
      Alert.alert("Error", "Please enter a house name");
      return;
    }

    if (!id || !accessToken) {
      Alert.alert("Error", "You must be logged in to create a household");
      return;
    }

    setIsLoading(true);

    try {
      const household = await createHousehold(
        {
          name: houseName.trim(),
          householdCode: householdCode,
          createdBy: id,
        },
        accessToken
      );

      // Update Redux store with new household info
      dispatch(
        setUser({
          id,
          user,
          household,
          accessToken,
        })
      );

      Alert.alert(
        "Success",
        `House "${houseName}" created successfully!\n\nYour household code is: ${householdCode}\n\nShare this code with your roommates so they can join.`,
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
      console.error("Create house error:", error);
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "Failed to create house. Please try again."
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
        <Text style={styles.headerTitle}>Create New House</Text>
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
            <HomeIcon size={32} color="white" />
          </LinearGradient>
          <Text style={styles.title}>Create Your House</Text>
          <Text style={styles.description}>
            Give your house a name to get started
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>House Name</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Smith Family Home, College House..."
              placeholderTextColor="#9CA3AF"
              value={houseName}
              onChangeText={setHouseName}
              maxLength={50}
              autoCapitalize="words"
              autoCorrect={false}
            />
          </View>

          {/* Household Code Display */}
          <View style={styles.codeContainer}>
            <Text style={styles.codeLabel}>Your Household Code</Text>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{householdCode}</Text>
            </View>
            <Text style={styles.codeHint}>
              Share this code with your roommates
            </Text>
          </View>

          {/* Create Button */}
          <TouchableOpacity
            style={[
              styles.createButton,
              (!houseName.trim() || isLoading) && styles.createButtonDisabled,
            ]}
            onPress={handleCreateHouse}
            disabled={!houseName.trim() || isLoading}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#8B5CF6", "#EC4899"]}
              style={styles.buttonGradient}
            >
              {isLoading ? (
                <Text style={styles.buttonText}>Creating...</Text>
              ) : (
                <View style={styles.buttonContent}>
                  <CheckIcon size={20} color="white" />
                  <Text style={styles.buttonText}>Create House</Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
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
    marginBottom: 24,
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
  },
  codeContainer: {
    marginBottom: 32,
    alignItems: "center",
  },
  codeLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 12,
  },
  codeBox: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#8B5CF6",
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginBottom: 8,
  },
  codeText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#8B5CF6",
    letterSpacing: 4,
    fontFamily: "monospace",
  },
  codeHint: {
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },
  createButton: {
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
  createButtonDisabled: {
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
});

export default CreateHousePage;
