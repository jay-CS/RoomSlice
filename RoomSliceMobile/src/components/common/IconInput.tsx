import React from "react";
import { View, TextInput, StyleSheet, TextInputProps } from "react-native";

interface IconInputProps extends TextInputProps {
  icon: React.ReactNode;
  error?: boolean;
}

const IconInput = ({ icon, error, style, ...props }: IconInputProps) => {
  return (
    <View style={[styles.container, error && styles.errorContainer]}>
      <View style={styles.iconContainer}>{icon}</View>
      <TextInput {...props} style={[styles.input, style]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "white",
  },
  errorContainer: {
    borderColor: "#DC2626",
  },
  iconContainer: {
    paddingLeft: 12,
    paddingRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: "#374151",
  },
});

export default IconInput;
