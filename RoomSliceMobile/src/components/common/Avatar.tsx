import React from "react";
import { View, Text, StyleSheet, Image, ViewStyle } from "react-native";

export interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: "small" | "medium" | "large" | "xlarge";
  showOnlineStatus?: boolean;
  isOnline?: boolean;
  style?: ViewStyle;
}

// Generate initials from name
const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);
};

// Generate color based on name for consistency
const getAvatarColor = (
  name: string
): { backgroundColor: string; borderColor: string } => {
  const colors = [
    { backgroundColor: "#8B5CF6", borderColor: "#7C3AED" }, // Purple
    { backgroundColor: "#3B82F6", borderColor: "#2563EB" }, // Blue
    { backgroundColor: "#EF4444", borderColor: "#DC2626" }, // Red
    { backgroundColor: "#10B981", borderColor: "#059669" }, // Green
    { backgroundColor: "#F59E0B", borderColor: "#D97706" }, // Orange
    { backgroundColor: "#EC4899", borderColor: "#DB2777" }, // Pink
  ];

  const index = name.length % colors.length;
  return colors[index];
};

const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  size = "medium",
  showOnlineStatus = false,
  isOnline = false,
  style,
}) => {
  const initials = getInitials(name);
  const colors = getAvatarColor(name);
  const sizeStyles = styles[`size_${size}`];
  const textSizeStyles = styles[`textSize_${size}`];

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.avatar,
          sizeStyles,
          { backgroundColor: colors.backgroundColor },
        ]}
      >
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={sizeStyles} />
        ) : (
          <Text style={[styles.initials, textSizeStyles, { color: "white" }]}>
            {initials}
          </Text>
        )}
      </View>

      {showOnlineStatus && (
        <View
          style={[
            styles.onlineStatus,
            styles[`statusSize_${size}`],
            { backgroundColor: isOnline ? "#10B981" : "#9CA3AF" },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    borderWidth: 2,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  initials: {
    fontWeight: "bold",
  },
  onlineStatus: {
    position: "absolute",
    bottom: 2,
    right: 2,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "white",
  },

  // Size variants
  size_small: {
    width: 32,
    height: 32,
    borderWidth: 1,
  },
  size_medium: {
    width: 48,
    height: 48,
    borderWidth: 2,
  },
  size_large: {
    width: 60,
    height: 60,
    borderWidth: 2,
  },
  size_xlarge: {
    width: 80,
    height: 80,
    borderWidth: 3,
  },

  // Text size variants
  textSize_small: {
    fontSize: 12,
  },
  textSize_medium: {
    fontSize: 16,
  },
  textSize_large: {
    fontSize: 18,
  },
  textSize_xlarge: {
    fontSize: 24,
  },

  // Status size variants
  statusSize_small: {
    width: 10,
    height: 10,
    borderWidth: 1,
  },
  statusSize_medium: {
    width: 14,
    height: 14,
    borderWidth: 2,
  },
  statusSize_large: {
    width: 16,
    height: 16,
    borderWidth: 2,
  },
  statusSize_xlarge: {
    width: 20,
    height: 20,
    borderWidth: 3,
  },
});

export default Avatar;
