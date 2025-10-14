import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { CreditCardIcon, TrashIcon } from "react-native-heroicons/outline";
import { router } from "expo-router";
import IconInput from "../common/IconInput";
import BaseDropdown from "../common/BaseDropdown";
import { DueDateCalendar } from "../common/DueDateCalendar";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { PaymentTask } from "../../../types/types";
import {
  deletePaymentTask,
  updatePaymentTask,
} from "../../redux/paymentTaskSlice/paymentTaskSlice";
import { PAYMENT_CATEGORY_DROPDOWN_ITEMS } from "../../utils/constants";
import { DateType } from "react-native-ui-datepicker";
import {
  updatePaymentTask as updatePaymentTaskApi,
  deletePaymentTask as deletePaymentTaskApi,
  markPaymentShareAsPaid,
} from "../../api/PaymentTaskApi";
import { DateUtils, CurrencyUtils, RoommateUtils } from "../../utils/utils";

const UpdatePaymentTaskForm = ({ task }: { task: PaymentTask }) => {
  const dispatch = useAppDispatch();
  const today = new Date();

  // Form state initialized with task data
  const [paymentTitle, setPaymentTitle] = useState(task?.title || "");
  const [amount, setAmount] = useState(
    task?.amount ? CurrencyUtils.formatForDisplay(task.amount) : ""
  );
  const [paymentCategory, setPaymentCategory] = useState(task?.category || "");
  const [description, setDescription] = useState(task?.description || "");
  const [dueDate, setDueDate] = useState<DateType>(
    task?.dueAt ? DateUtils.parseIsoDateWithDefault(task.dueAt) : today
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const [paymentShares, setPaymentShares] = useState(task?.paymentShares || []);
  const roomates = useAppSelector((state) => state.userSliceReducer.roomates);
  const currentUserId = useAppSelector((state) => state.userSliceReducer.id);
  const accessToken = useAppSelector(
    (state) => state.userSliceReducer.accessToken
  );
  // Check if current user owns this payment task
  const isOwner = task.paidBy === currentUserId;

  // Get roommates who owe money (excluding the payer)
  const roomatesWhoOwe = RoommateUtils.getRoommatesWhoOwe(
    roomates,
    paymentShares,
    task.paidBy
  );

  // If user doesn't own the task, redirect back
  if (!isOwner) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            You can only edit payment tasks that you created.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleTogglePaymentStatus = async (
    userId: string,
    markAsPaid: boolean
  ) => {
    try {
      if (markAsPaid) {
        await markPaymentShareAsPaid(task.id, userId, accessToken);
      }
      // Update local state
      setPaymentShares((prevShares) =>
        prevShares.map((share) =>
          share.userId === userId
            ? {
                ...share,
                status: markAsPaid ? "paid" : "unpaid",
                paidAt: markAsPaid ? new Date().toISOString() : undefined,
              }
            : share
        )
      );
    } catch (error) {
      console.error("Error updating payment status:", error);
      Alert.alert(
        "Error",
        "Failed to update payment status. Please try again."
      );
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Payment",
      "Are you sure you want to delete this payment? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            deletePaymentTaskApi(task.id, task.paidBy, accessToken);
            dispatch(deletePaymentTask(task.id));
            router.back();
          },
        },
      ]
    );
  };

  const handleUpdate = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await updatePaymentTaskApi(
        task.id,
        {
          title: paymentTitle,
          totalAmountCents: CurrencyUtils.dollarsToCents(
            CurrencyUtils.parseCurrency(amount)
          ),
          category: paymentCategory,
          dueAt: DateUtils.formatToIsoString(dueDate as Date),
          description: description,
        },
        task.paidBy,
        accessToken
      );
      if (!response) {
        throw new Error("Failed to update payment task");
      }

      dispatch(
        updatePaymentTask({
          ...response,
          amount: CurrencyUtils.parseCurrency(amount),
          splitAmount: CurrencyUtils.parseCurrency(amount),
          dueAt: DateUtils.formatToIsoString(dueDate as Date),
          paymentShares: paymentShares, // Preserve existing payment shares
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
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Payment Title */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Payment Title*</Text>
          <TextInput
            value={paymentTitle}
            onChangeText={setPaymentTitle}
            style={styles.input}
            placeholder="Enter payment title"
          />
        </View>

        {/* Amount */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Amount*</Text>
          <IconInput
            icon={<CreditCardIcon size={20} color="#6B7280" />}
            value={amount}
            onChangeText={(text) => {
              if (/^\d*\.?\d*$/.test(text)) {
                setAmount(text);
              }
            }}
            placeholder="0.00"
            keyboardType="decimal-pad"
          />
        </View>

        {/* Category */}
        <BaseDropdown
          label="Category"
          items={PAYMENT_CATEGORY_DROPDOWN_ITEMS}
          value={paymentCategory}
          setValue={setPaymentCategory}
          open={categoryPickerOpen}
          setOpen={setCategoryPickerOpen}
          placeholder="Select category"
          isRequired
          zIndex={3000}
        />

        {/* Split Among with increased spacing 
        TODO: Fix this, we need to get the split among from the payment shares
        */}
        {/* <View style={styles.splitAmongSection}>
          <CheckboxList
            label="Split Among"
            items={
              task?.splitAmong?.map((r) => ({
                label: r.name,
                value: r.name,
                disabled: task?.paidAmong?.map((r) => r.name).includes(r.name),
              })) || []
            }
            selectedValues={splitAmong}
            onSelectionChange={setSplitAmong}
            isRequired
          />
        </View> */}

        {/* Due Date and Description - compact section */}
        <View style={styles.compactSection}>
          {/* Due Date */}
          <DueDateCalendar
            dueDate={dueDate}
            setDueDate={(date) => setDueDate(date as DateType)}
            inputLabel="Due Date"
            minDate={dueDate}
          />

          {/* Description */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              style={[styles.input, styles.textArea]}
              placeholder="Add any additional details..."
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        {/* Payment Shares Section */}
        {paymentShares.length > 0 && (
          <View style={styles.paymentSharesSection}>
            <Text style={styles.paymentSharesSectionTitle}>Payment Status</Text>
            <View style={styles.paymentSharesContainer}>
              {paymentShares
                .filter((share) => share.userId !== task.paidBy) // Filter out the user who paid
                .map((share, index) => {
                  const roomateName = RoommateUtils.findRoommateNameById(
                    roomates,
                    share.userId
                  );
                  const isPaid = share.status === "paid";

                  return (
                    <View key={index} style={styles.paymentShareItem}>
                      <View style={styles.paymentShareInfo}>
                        <Text style={styles.paymentShareName}>
                          {roomateName}
                        </Text>
                        <Text style={styles.paymentShareAmount}>
                          {CurrencyUtils.formatForDisplay(
                            CurrencyUtils.centsToDollars(share.amountCents)
                          )}
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={[
                          styles.paymentStatusButton,
                          isPaid ? styles.paidButton : styles.unpaidButton,
                        ]}
                        onPress={() =>
                          handleTogglePaymentStatus(share.userId, !isPaid)
                        }
                      >
                        <Text
                          style={[
                            styles.paymentStatusText,
                            isPaid ? styles.paidText : styles.unpaidText,
                          ]}
                        >
                          {isPaid ? "✅ Paid" : "⏳ Unpaid"}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
            </View>
          </View>
        )}

        {/* Delete Section */}
        <View style={styles.deleteSection}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <TrashIcon size={20} color="#DC2626" />
            <Text style={styles.deleteButtonText}>Delete Payment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdate}
          disabled={isSubmitting}
        >
          <Text style={styles.updateButtonText}>
            {isSubmitting ? "Updating..." : "Update Payment"}
          </Text>
        </TouchableOpacity>
      </View>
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
  scrollContent: {
    paddingHorizontal: 16,
  },
  // Delete Section Styles
  deleteSection: {
    marginTop: 24,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#DC2626",
  },
  splitAmongSection: {
    marginTop: 12, // Increased spacing above Split Among
    marginBottom: 8, // Small gap before Due Date
  },
  compactSection: {
    gap: 12, // Reduced gap between Due Date and Description
  },
  inputContainer: {
    gap: 8,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  input: {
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
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    marginHorizontal: -20,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(124, 58, 237, 0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 6,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(124, 58, 237, 0.24)",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  updateButton: {
    flex: 1,
    backgroundColor: "#4F46E5",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  updateButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  // Payment Shares Styles
  paymentSharesContainer: {
    gap: 12,
  },
  paymentShareItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  paymentShareInfo: {
    flex: 1,
  },
  paymentShareName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  paymentShareAmount: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  paymentStatusButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  paidButton: {
    backgroundColor: "#DCFCE7",
    borderColor: "#059669",
  },
  unpaidButton: {
    backgroundColor: "#FEF3C7",
    borderColor: "#D97706",
  },
  paymentStatusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  paidText: {
    color: "#059669",
  },
  unpaidText: {
    color: "#D97706",
  },
  paymentSharesSection: {
    marginTop: 12,
  },
  paymentSharesSectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  // Error styles
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#DC2626",
    textAlign: "center",
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default UpdatePaymentTaskForm;
