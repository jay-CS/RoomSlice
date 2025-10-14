import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  UserIcon,
  SunIcon,
  BellIcon,
  HomeIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
} from "react-native-heroicons/outline";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { router } from "expo-router";
import { logout } from "../../redux/userSlice/userSlice";

const SettingsPage = () => {
  const insets = useSafeAreaInsets();
  const { user, id, household } = useAppSelector(
    (state) => state.userSliceReducer
  );
  const dispatch = useAppDispatch();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => {
          // TODO: Clear Redux state and navigate to login
          dispatch(logout());
          router.replace("/auth/LoginPage");
        },
      },
    ]);
  };

  const handleEditProfile = () => {
    router.push("/settings/EditProfilePage");
  };

  const handleHouseSettings = () => {
    // TODO: Navigate to house settings
  };

  const handlePrivacy = () => {
    // TODO: Navigate to privacy settings
  };

  const handleNotifications = () => {
    // TODO: Navigate to notification settings
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.stickyHeader, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your account and preferences</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 60 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* User Account Card */}
        <View style={styles.userCard}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </Text>
              </View>
              <View style={styles.onlineIndicator} />
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.loggedInText}>Logged in as</Text>
              <Text style={styles.userName}>{user?.name || "User"}</Text>
              {household?.householdCode && (
                <Text style={styles.householdCode}>
                  Code: {household.householdCode}
                </Text>
              )}
            </View>
          </View>
          <TouchableOpacity onPress={handleEditProfile}>
            <ArrowRightIcon size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          {/* Dark Mode */}
          <View style={styles.settingCard}>
            <View style={styles.settingInfo}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#FEF3C7" }]}
              >
                <SunIcon size={20} color="#F59E0B" />
              </View>
              <View style={styles.settingDetails}>
                <Text style={styles.settingTitle}>Dark Mode</Text>
                <Text style={styles.settingSubtitle}>
                  {darkMode ? "Dark theme active" : "Light theme active"}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.toggle, darkMode && styles.toggleActive]}
              onPress={() => setDarkMode(!darkMode)}
            >
              <View
                style={[
                  styles.toggleThumb,
                  darkMode && styles.toggleThumbActive,
                ]}
              />
            </TouchableOpacity>
          </View>

          {/* Notifications */}
          <View style={styles.settingCard}>
            <View style={styles.settingInfo}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#DCFCE7" }]}
              >
                <BellIcon size={20} color="#16A34A" />
              </View>
              <View style={styles.settingDetails}>
                <Text style={styles.settingTitle}>Notifications</Text>
                <View style={styles.notificationStatus}>
                  <View style={styles.statusDot} />
                  <Text style={styles.settingSubtitle}>
                    {notifications ? "Enabled" : "Disabled"}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={handleNotifications}>
              <ArrowRightIcon size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          {/* House Settings */}
          <View style={styles.settingCard}>
            <View style={styles.settingInfo}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#FED7AA" }]}
              >
                <HomeIcon size={20} color="#EA580C" />
              </View>
              <View style={styles.settingDetails}>
                <Text style={styles.settingTitle}>House Settings</Text>
                <Text style={styles.settingSubtitle}>
                  Manage your household
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={handleHouseSettings}>
              <ArrowRightIcon size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Profile */}
          <View style={styles.settingCard}>
            <View style={styles.settingInfo}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#DBEAFE" }]}
              >
                <UserIcon size={20} color="#2563EB" />
              </View>
              <View style={styles.settingDetails}>
                <Text style={styles.settingTitle}>Profile</Text>
                <Text style={styles.settingSubtitle}>
                  Edit your information
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={handleEditProfile}>
              <ArrowRightIcon size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Privacy */}
          <View style={styles.settingCard}>
            <View style={styles.settingInfo}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#F3E8FF" }]}
              >
                <ShieldCheckIcon size={20} color="#7C3AED" />
              </View>
              <View style={styles.settingDetails}>
                <Text style={styles.settingTitle}>Privacy</Text>
                <Text style={styles.settingSubtitle}>
                  Configure privacy settings
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={handlePrivacy}>
              <ArrowRightIcon size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <ArrowRightIcon size={20} color="#DC2626" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent", // Use global gradient
  },
  stickyHeader: {
    backgroundColor: "#F8F4FF",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(229, 231, 235, 0.5)",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  userCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: "#7C3AED",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "white",
  },
  userDetails: {
    flex: 1,
  },
  loggedInText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
  },
  householdCode: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 6,
    fontFamily: "monospace",
    letterSpacing: 2,
    fontWeight: "600",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
  },
  settingCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingDetails: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1F2937",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  notificationStatus: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10B981",
    marginRight: 6,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: "#7C3AED",
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "white",
    alignSelf: "flex-start",
  },
  toggleThumbActive: {
    alignSelf: "flex-end",
  },
  signOutButton: {
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
    marginBottom: 20,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#DC2626",
  },
});

export default SettingsPage;
