import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { CheckIcon } from "react-native-heroicons/outline";
import { ExclamationCircleIcon } from "react-native-heroicons/outline";

export interface CheckboxItem {
  label: string;
  value: string;
  icon?: () => React.JSX.Element;
}

interface CheckboxListProps {
  label: string;
  items: CheckboxItem[];
  selectedValues: string[];
  onSelectionChange: (values: string[]) => void;
  error?: string;
  isRequired?: boolean;
}

const CheckboxList = ({
  label,
  items,
  selectedValues,
  onSelectionChange,
  error,
  isRequired = false,
}: CheckboxListProps) => {
  const handleItemPress = (value: string) => {
    if (selectedValues.includes(value)) {
      onSelectionChange(selectedValues.filter((v) => v !== value));
    } else {
      onSelectionChange([...selectedValues, value]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {isRequired && "*"}
      </Text>
      <ScrollView
        style={[styles.listContainer, error && styles.errorBorder]}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item) => (
          <TouchableOpacity
            key={item.value}
            style={styles.itemContainer}
            onPress={() => handleItemPress(item.value)}
          >
            <View style={styles.checkboxRow}>
              <View
                style={[
                  styles.checkbox,
                  selectedValues.includes(item.value) &&
                    styles.checkboxSelected,
                ]}
              >
                {selectedValues.includes(item.value) && (
                  <CheckIcon size={16} color="white" />
                )}
              </View>
              <View style={styles.labelContainer}>
                {item.icon && (
                  <View style={styles.iconContainer}>{item.icon()}</View>
                )}
                <Text style={styles.itemLabel}>{item.label}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    gap: 8,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  listContainer: {
    maxHeight: 200,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "white",
  },
  scrollContent: {
    padding: 8,
  },
  itemContainer: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSelected: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  labelContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconContainer: {
    width: 24,
    alignItems: "center",
  },
  itemLabel: {
    fontSize: 16,
    color: "#374151",
  },
  errorBorder: {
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

export default CheckboxList;
