import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { PAYMENT_CATEGORY_DROPDOWN_ITEMS } from "../../utils/constants";
import {
  ExclamationCircleIcon,
  CurrencyDollarIcon,
} from "react-native-heroicons/outline";
import { router } from "expo-router";
import IconInput from "../common/IconInput";
import CheckboxList from "../common/CheckboxList";
import BaseDropdown from "../common/BaseDropdown";
import {
  TASK_FIELD_TITLE_MAX_LENGTH,
  TASK_FIELD_DESCRIPTION_MAX_LENGTH,
} from "../../utils/constants";
import { DueDateCalendar } from "../common/DueDateCalendar";
import { createPaymentTask as createPaymentTaskApi } from "../../api/PaymentTaskApi";
import {
  DateUtils,
  sanitizeAmountInput,
  CurrencyUtils,
} from "../../utils/utils";
import { DateType } from "react-native-ui-datepicker";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { createPaymentTask } from "../../redux/paymentTaskSlice/paymentTaskSlice";
import FormFooter from "../common/FormFooter";

interface FormErrors {
  title?: string;
  amount?: string;
  paidBy?: string;
  category?: string;
  splitAmount?: string;
  splitAmong?: string;
  dueDate?: string;
}

const CreatePaymentTaskForm = () => {
  const today = new Date();
  const userState = useAppSelector((state) => state.userSliceReducer);
  const { roomates, id, household } = userState;
  const dispatch = useAppDispatch();

  // Form state
  const [paymentTitle, setPaymentTitle] = useState("");
  const [paymentDescription, setPaymentDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentCategory, setPaymentCategory] = useState(
    PAYMENT_CATEGORY_DROPDOWN_ITEMS[0].value
  );
  const [dueDate, setDueDate] = useState<DateType>(today);
  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const [selectedRoomates, setSelectedRoomates] = useState<string[]>([]);
  const accessToken = useAppSelector(
    (state) => state.userSliceReducer.accessToken
  );

  // Error state + submitting state
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAmountChange = (text: string) => {
    if (text === "") {
      setAmount("");
      return;
    }
    const cleanedText = sanitizeAmountInput(text);
    setAmount(cleanedText);
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!paymentTitle.trim()) {
      newErrors.title = "Title is required";
    }

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = "Valid amount is required";
    }

    if (!paymentCategory) {
      newErrors.category = "Category is required";
    }

    if (selectedRoomates.length === 0) {
      newErrors.splitAmong = "Select at least one roommate";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await createPaymentTaskApi(
        {
          title: paymentTitle,
          totalAmountCents: CurrencyUtils.dollarsToCents(
            CurrencyUtils.parseCurrency(amount)
          ),
          category: paymentCategory,
          description: paymentDescription,
          dueAt: DateUtils.formatToIsoString(dueDate as Date),
          householdId: household.id,
          paidBy: id,
          shares: selectedRoomates.map((roommateId) => ({
            userId: roommateId,
            amountCents: Math.round(
              CurrencyUtils.dollarsToCents(
                CurrencyUtils.parseCurrency(amount)
              ) / selectedRoomates.length
            ),
          })),
        },
        id,
        accessToken
      );
      if (!response) {
        throw new Error("Failed to create payment task");
      }

      dispatch(
        createPaymentTask({
          ...response,
          amount: CurrencyUtils.parseCurrency(amount),
          splitAmount: CurrencyUtils.parseCurrency(amount),
          dueAt: DateUtils.formatToIsoString(dueDate as Date),
        })
      );
    } catch (error) {
      console.error(error);
    }

    setIsSubmitting(false);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Payment Title + Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Payment Title*</Text>
          <TextInput
            placeholder="e.g. Electricity Bill, Grocery Shopping, etc."
            value={paymentTitle}
            onChangeText={setPaymentTitle}
            style={[styles.textInput, errors.title && styles.inputError]}
            maxLength={TASK_FIELD_TITLE_MAX_LENGTH}
          />
          {errors.title && (
            <View style={styles.errorContainer}>
              <ExclamationCircleIcon size={16} color="#DC2626" />
              <Text style={styles.errorText}>{errors.title}</Text>
            </View>
          )}
        </View>

        {/* Amount + Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Amount*</Text>
          <IconInput
            icon={<CurrencyDollarIcon size={20} color="#6B7280" />}
            placeholder="0.00"
            value={amount}
            onChangeText={handleAmountChange}
            error={!!errors.amount}
            keyboardType="decimal-pad"
            maxLength={10}
          />
          {errors.amount && (
            <View style={styles.errorContainer}>
              <ExclamationCircleIcon size={16} color="#DC2626" />
              <Text style={styles.errorText}>{errors.amount}</Text>
            </View>
          )}
        </View>

        {/* Payment Category + Input */}
        <View style={styles.inputContainer}>
          <BaseDropdown
            label="Payment Category"
            items={PAYMENT_CATEGORY_DROPDOWN_ITEMS}
            value={paymentCategory}
            setValue={setPaymentCategory}
            open={categoryPickerOpen}
            setOpen={setCategoryPickerOpen}
            error={errors.category}
            placeholder="Select category"
            isRequired
            zIndex={3000}
          />
        </View>

        {/* Split Among Checkbox List */}
        <CheckboxList
          label="Split Among"
          items={roomates.map((roomate) => ({
            label: roomate.name,
            value: roomate.id.toString(),
          }))}
          selectedValues={selectedRoomates}
          onSelectionChange={setSelectedRoomates}
          error={errors.splitAmong}
          isRequired
        />

        {/* Due Date + Input */}
        <DueDateCalendar
          dueDate={dueDate}
          setDueDate={setDueDate}
          inputLabel="Due Date*"
        />

        {/* Payment Description + Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Payment Description*</Text>
          <TextInput
            placeholder="Add any additional details..."
            value={paymentDescription}
            onChangeText={setPaymentDescription}
            style={[styles.textInput, styles.textArea]}
            multiline
            numberOfLines={4}
            maxLength={TASK_FIELD_DESCRIPTION_MAX_LENGTH}
          />
        </View>
      </ScrollView>

      {/* Submit Button and Cancel Button */}
      <FormFooter
        primaryButton={{
          title: "Create",
          onPress: handleSubmit,
          loading: isSubmitting,
          disabled: isSubmitting,
        }}
        secondaryButton={{
          title: "Cancel",
          onPress: () => router.back(),
        }}
      />
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  inputContainer: {
    width: "100%",
    flexDirection: "column",
    gap: 8,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  textInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "white",
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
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

export default CreatePaymentTaskForm;
