import React from "react";
import { View, Text, StyleSheet } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { ExclamationCircleIcon } from "react-native-heroicons/outline";

export interface DropdownItem {
  label: string;
  value: string;
  icon?: () => React.JSX.Element;
}

interface BaseDropdownProps {
  label: string;
  items: DropdownItem[];
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  error?: string;
  placeholder: string;
  zIndex?: number;
  isRequired?: boolean;
}

const BaseDropdown = ({
  label,
  items,
  value,
  setValue,
  open,
  setOpen,
  error,
  placeholder,
  zIndex = 1,
  isRequired = false,
}: BaseDropdownProps) => {
  return (
    <View style={[styles.container, { zIndex }]}>
      <Text style={styles.label}>
        {label}
        {isRequired && "*"}
      </Text>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        style={[styles.dropdown, error && styles.inputError]}
        dropDownContainerStyle={styles.dropdownContainer}
        textStyle={styles.dropdownText}
        placeholder={placeholder}
        placeholderStyle={styles.placeholderText}
        listMode="SCROLLVIEW"
      />
      {error && (
        <View style={styles.errorContainer}>
          <ExclamationCircleIcon size={16} color="#DC2626" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "column",
    gap: 8,
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  dropdown: {
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "white",
  },
  dropdownContainer: {
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dropdownText: {
    fontSize: 16,
    color: "#374151",
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  inputError: {
    borderColor: "#DC2626",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
  },
});

export default BaseDropdown;
