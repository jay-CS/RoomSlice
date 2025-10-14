import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost" | "gradient";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  icon,
  iconPosition = "left",
  style,
  textStyle,
  fullWidth = false,
}) => {
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[`size_${size}`],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ];

  const textButtonStyle = [
    styles.text,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    disabled && styles.textDisabled,
    textStyle,
  ];

  const renderContent = () => (
    <>
      {icon && iconPosition === "left" && (
        <Text style={styles.iconSpacing}>{icon}</Text>
      )}
      <Text style={textButtonStyle}>{loading ? "Loading..." : title}</Text>
      {icon && iconPosition === "right" && (
        <Text style={styles.iconSpacing}>{icon}</Text>
      )}
    </>
  );

  if (variant === "gradient") {
    return (
      <TouchableOpacity
        style={[buttonStyle, { backgroundColor: "transparent" }]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={disabled ? ["#9CA3AF", "#6B7280"] : ["#7C3AED", "#5B21B6"]}
          style={[
            styles.gradientButton,
            styles[`size_${size}`],
            fullWidth && styles.fullWidth,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },

  // Variants
  primary: {
    backgroundColor: "#7C3AED",
  },
  secondary: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  danger: {
    backgroundColor: "#DC2626",
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#7C3AED",
  },
  gradient: {
    backgroundColor: "transparent",
  },

  // Sizes
  size_small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  size_medium: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    minHeight: 44,
  },
  size_large: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    minHeight: 52,
  },

  // Full width
  fullWidth: {
    width: "100%",
  },

  // Disabled state
  disabled: {
    backgroundColor: "#9CA3AF",
    borderColor: "#9CA3AF",
  },

  // Text styles
  text: {
    fontWeight: "600",
    textAlign: "center",
  },
  text_primary: {
    color: "white",
  },
  text_secondary: {
    color: "#374151",
  },
  text_danger: {
    color: "white",
  },
  text_ghost: {
    color: "#7C3AED",
  },

  // Text sizes
  textSize_small: {
    fontSize: 14,
  },
  textSize_medium: {
    fontSize: 16,
  },
  textSize_large: {
    fontSize: 18,
  },

  // Text disabled
  textDisabled: {
    color: "#6B7280",
  },

  // Icon spacing
  iconSpacing: {
    marginHorizontal: 4,
  },

  // Gradient button
  gradientButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
});

export default Button;
