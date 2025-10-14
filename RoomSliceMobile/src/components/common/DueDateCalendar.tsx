import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import DateTimePicker, {
  DateType,
  useDefaultStyles,
} from "react-native-ui-datepicker";
import IconInput from "../common/IconInput";
import { CalendarIcon } from "react-native-heroicons/outline";
import { DateUtils } from "../../utils/utils";

type DueDateCalendarProps = {
  dueDate: DateType;
  setDueDate: (date: DateType) => void;
  inputLabel: string;
  minDate?: DateType;
  maxDate?: DateType;
};

export const DueDateCalendar = ({
  dueDate,
  setDueDate,
  inputLabel,
  minDate,
  maxDate,
}: DueDateCalendarProps) => {
  const datePickerStyles = useDefaultStyles();
  const [dueDateCalendarOpen, setDueDateCalendarOpen] = useState(false);

  // Get current date and time
  const now = new Date();
  // Set minimum date to current time
  const minDateValue = minDate || now;
  // Set maximum date to 6 months from now
  const maxDateValue =
    maxDate || new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000);

  // Format the date for display
  const formatDate = (date: DateType) => {
    if (!date) return "";
    const d = date instanceof Date ? date : new Date(date as string);
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <View
      style={[
        styles.inputContainer,
        dueDateCalendarOpen ? { marginBottom: -8 } : { marginBottom: 16 },
      ]}
    >
      <Text style={styles.label}>{inputLabel}</Text>
      <IconInput
        icon={<CalendarIcon size={20} color="#6B7280" />}
        placeholder="Select due date"
        value={formatDate(dueDate)}
        onPress={() => setDueDateCalendarOpen((prev) => !prev)}
        readOnly
      />
      {dueDateCalendarOpen && (
        <DateTimePicker
          date={dueDate || now}
          onChange={({ date }) => {
            setDueDate(date);
            setDueDateCalendarOpen(false);
          }}
          mode="single"
          styles={datePickerStyles}
          minDate={minDateValue}
          maxDate={maxDateValue}
          disableYearPicker
          disableMonthPicker
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: "100%",
    flexDirection: "column",
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
});
