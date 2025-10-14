import React, { ReactNode } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import Button from "./Button";

export interface FormFooterProps {
  primaryButton: {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: "primary" | "secondary" | "danger" | "ghost" | "gradient";
  };
  secondaryButton?: {
    title: string;
    onPress: () => void;
    disabled?: boolean;
  };
  children?: ReactNode;
  style?: any;
}

const FormFooter: React.FC<FormFooterProps> = ({
  primaryButton,
  secondaryButton,
  children,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {children}
      <View style={styles.buttonContainer}>
        {secondaryButton && (
          <TouchableOpacity
            onPress={secondaryButton.onPress}
            disabled={secondaryButton.disabled}
            style={styles.secondaryButton}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>
              {secondaryButton.title}
            </Text>
          </TouchableOpacity>
        )}
        <Button
          title={primaryButton.title}
          onPress={primaryButton.onPress}
          variant={primaryButton.variant || "primary"}
          disabled={primaryButton.disabled}
          loading={primaryButton.loading}
          style={styles.primaryButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    paddingBottom: 16,
  },
  primaryButton: {
    flex: 1,
  },
  secondaryButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(124, 58, 237, 0.24)",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
});

export default FormFooter;
