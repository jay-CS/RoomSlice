import React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";

export interface BadgeProps {
  text: string;
  variant?: "default" | "success" | "warning" | "error" | "info" | "outline";
  size?: "small" | "medium" | "large";
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "default",
  size = "medium",
  icon,
  style,
  textStyle,
}) => {
  const badgeStyle = [
    styles.base,
    styles[variant],
    styles[`size_${size}`],
    style,
  ];

  const badgeTextStyle = [
    styles.text,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    textStyle,
  ];

  return (
    <View style={badgeStyle}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={badgeTextStyle}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 9999,
    alignSelf: "flex-start",
  },

  // Variants
  default: {
    backgroundColor: "#F3F4F6",
  },
  success: {
    backgroundColor: "#D1FAE5",
  },
  warning: {
    backgroundColor: "#FEF3C7",
  },
  error: {
    backgroundColor: "#FEE2E2",
  },
  info: {
    backgroundColor: "#DBEAFE",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },

  // Sizes
  size_small: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 2,
  },
  size_medium: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  size_large: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },

  // Text styles
  text: {
    fontWeight: "500",
  },
  text_default: {
    color: "#374151",
  },
  text_success: {
    color: "#065F46",
  },
  text_warning: {
    color: "#92400E",
  },
  text_error: {
    color: "#991B1B",
  },
  text_info: {
    color: "#1E40AF",
  },
  text_outline: {
    color: "#374151",
  },

  // Text sizes
  textSize_small: {
    fontSize: 10,
  },
  textSize_medium: {
    fontSize: 12,
  },
  textSize_large: {
    fontSize: 14,
  },

  // Icon container
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Badge;
