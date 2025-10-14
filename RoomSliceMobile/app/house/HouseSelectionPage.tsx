import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  HomeIcon,
  PlusIcon,
  KeyIcon,
  ChevronRightIcon,
} from "react-native-heroicons/outline";
import { useAppSelector } from "../../src/redux/hooks";

const HouseSelectionPage = () => {
  const insets = useSafeAreaInsets();
  const user = useAppSelector((state) => state.userSliceReducer.user);

  const handleCreateHouse = () => {
    router.push("/house/CreateHousePage");
  };

  const handleJoinHouse = () => {
    router.push("/house/JoinHousePage");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={["#FF6B6B", "#4ECDC4"]}
              style={styles.logoGradient}
            >
              <HomeIcon size={32} color="white" />
            </LinearGradient>
          </View>
          <Text style={styles.welcomeTitle}>
            Welcome,{" "}
            <Text style={styles.userName}>
              {user?.name?.split(" ")[0] || "User"}!
            </Text>
          </Text>
          <Text style={styles.subtitle}>Let's set up your living space</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {/* Create New House Button */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCreateHouse}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#8B5CF6", "#EC4899"]}
              style={styles.buttonGradient}
            >
              <View style={styles.buttonContent}>
                <View style={styles.iconContainer}>
                  <LinearGradient
                    colors={["#EC4899", "#F97316"]}
                    style={styles.iconGradient}
                  >
                    <PlusIcon size={20} color="white" />
                  </LinearGradient>
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.buttonTitle}>Create New House</Text>
                  <Text style={styles.buttonDescription}>
                    Start fresh and invite roommates
                  </Text>
                </View>
                <ChevronRightIcon size={20} color="#374151" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Join Existing House Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.joinButton]}
            onPress={handleJoinHouse}
            activeOpacity={0.8}
          >
            <View style={styles.buttonContent}>
              <View style={styles.iconContainer}>
                <View style={styles.joinIconBackground}>
                  <KeyIcon size={20} color="#8B5CF6" />
                </View>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>Join Existing House</Text>
                <Text style={styles.buttonDescription}>
                  Enter a code to join roommates
                </Text>
              </View>
              <ChevronRightIcon size={20} color="#374151" />
            </View>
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
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 60,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 24,
  },
  logoGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#8B5CF6",
    marginBottom: 8,
    textAlign: "center",
  },
  userName: {
    color: "#EC4899",
  },
  subtitle: {
    fontSize: 16,
    color: "#9CA3AF",
    textAlign: "center",
  },
  actionsContainer: {
    gap: 16,
  },
  actionButton: {
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonGradient: {
    borderRadius: 16,
    padding: 1,
  },
  joinButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  buttonContent: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 16,
  },
  iconGradient: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  joinIconBackground: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  buttonDescription: {
    fontSize: 14,
    color: "#6B7280",
  },
});

export default HouseSelectionPage;
