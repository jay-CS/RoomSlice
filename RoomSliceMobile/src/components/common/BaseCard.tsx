import React, { ReactNode } from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

export interface BaseCardProps {
  children: ReactNode;
  style?: ViewStyle;
  variant?: "default" | "elevated" | "outlined";
  padding?: "small" | "medium" | "large";
  borderRadius?: "small" | "medium" | "large";
  borderLeftColor?: string;
  borderLeftWidth?: number;
  onPress?: () => void;
}

const BaseCard: React.FC<BaseCardProps> = ({
  children,
  style,
  variant = "default",
  padding = "medium",
  borderRadius = "medium",
  borderLeftColor,
  borderLeftWidth,
  onPress,
}) => {
  const cardStyle = [
    styles.base,
    styles[variant],
    styles[`padding_${padding}`],
    styles[`borderRadius_${borderRadius}`],
    borderLeftColor && {
      borderLeftColor,
      borderLeftWidth: borderLeftWidth || 4,
    },
    style,
  ];

  if (onPress) {
    const { TouchableOpacity } = require("react-native");
    return (
      <TouchableOpacity style={cardStyle} onPress={onPress}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: "white",
  },

  // Variants
  default: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  elevated: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  outlined: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  // Padding variants
  padding_small: {
    padding: 8,
  },
  padding_medium: {
    padding: 12,
  },
  padding_large: {
    padding: 20,
  },

  // Border radius variants
  borderRadius_small: {
    borderRadius: 8,
  },
  borderRadius_medium: {
    borderRadius: 12,
  },
  borderRadius_large: {
    borderRadius: 16,
  },
});

export default BaseCard;
