import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { DateUtils, CurrencyUtils } from "../../utils/utils";
import {
  CalendarIcon,
  UserIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  ExclamationCircleIcon,
} from "react-native-heroicons/outline";
import { router } from "expo-router";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { markPaymentShareAsPaid } from "../../api/PaymentTaskApi";
import { updatePaymentTask } from "../../redux/paymentTaskSlice/paymentTaskSlice";

interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

interface PaymentFormErrors {
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
}

const PaymentDetailsSection = ({ taskId }: { taskId: string }) => {
  const paymentTask = useAppSelector((state) =>
    state.paymentTaskSliceReducer.householdPaymentTasks.find(
      (task) => task.id === taskId
    )
  );
  const isUserTask =
    paymentTask?.paidBy ===
    useAppSelector((state) => state.userSliceReducer.id);
  const paidByName = isUserTask
    ? useAppSelector((state) => state.userSliceReducer.user.name)
    : useAppSelector(
        (state) =>
          state.userSliceReducer.roomates.find(
            (roomate) => roomate.id === paymentTask?.paidBy
          )?.name
      );
  const color = "orange";
  const parsedDate = DateUtils.parseIsoDate(paymentTask?.dueDate || "");
  const splitAmount =
    paymentTask?.amount !== undefined && paymentTask?.paymentShares?.length
      ? paymentTask.amount / paymentTask.paymentShares.length
      : 0;
  return (
    <View style={styles.paymentDetailsSection}>
      {/* Header */}
      <View style={styles.paymentDetailsHeader}>
        <View style={styles.headerLeft}>
          <View style={styles.orangeDot} />
          <Text style={styles.headerTitle}>Payment Details</Text>
        </View>
      </View>

      {/* Title and Category */}
      <View style={styles.titleContainer}>
        <View style={styles.titleLeft}>
          <ShoppingCartIcon size={20} color={color} />
          <Text style={styles.titleText}>{paymentTask?.title}</Text>
        </View>
        <View style={[styles.categoryBadge, { backgroundColor: color }]}>
          <Text style={styles.categoryText}>{paymentTask?.category}</Text>
        </View>
      </View>

      {/* Paid By and Due Date */}
      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <UserIcon size={20} color="#6B7280" />
          <Text style={styles.infoText}>Paid by: {paidByName}</Text>
        </View>
        <View style={styles.infoRow}>
          <CalendarIcon size={20} color="#6B7280" />
          <Text style={styles.infoText}>
            Due: {parsedDate?.toLocaleDateString()}
          </Text>
        </View>
      </View>

      {/* Amount Breakdown */}
      <View style={styles.amountSection}>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>Total Amount:</Text>
          <Text style={styles.amountValue}>
            ${paymentTask?.amount.toFixed(2)}
          </Text>
        </View>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>
            Split {paymentTask?.paymentShares?.length} ways:
          </Text>
          <Text style={styles.amountValue}>
            $
            {paymentTask?.amount !== undefined &&
            paymentTask?.paymentShares?.length
              ? `${splitAmount.toFixed(2)}`
              : "0.00"}
          </Text>
        </View>
        <View style={[styles.amountRow, styles.yourAmount]}>
          <Text style={styles.yourAmountLabel}>Your Amount:</Text>
          <Text style={styles.yourAmountValue}>${splitAmount}</Text>
        </View>
      </View>
    </View>
  );
};

const PaymentSection = ({
  onPaymentDataChange,
  errors,
}: {
  onPaymentDataChange: (data: PaymentFormData) => void;
  errors: PaymentFormErrors;
}) => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const handleCardNumberChange = (text: string) => {
    // Handle backspace case - if text is shorter than current state, user is deleting
    if (text.length < cardNumber.length) {
      // Remove any non-numeric characters and reformat
      const numbersOnly = text.replace(/\D/g, "");
      const formatted = numbersOnly.replace(/(.{4})/g, "$1 ").trim();
      setCardNumber(formatted);
      onPaymentDataChange({ cardNumber: formatted, expiryDate, cvv });
      return;
    }

    // Remove any non-numeric characters
    const numbersOnly = text.replace(/\D/g, "");

    if (numbersOnly.length > 16) {
      return;
    }

    // Format card number with spaces every 4 digits
    const formatted = numbersOnly.replace(/(.{4})/g, "$1 ").trim();

    setCardNumber(formatted);
    onPaymentDataChange({ cardNumber: formatted, expiryDate, cvv });
  };

  const handleExpiryDateChange = (text: string) => {
    // Handle backspace case - if text is shorter than current state, user is deleting
    if (text.length < expiryDate.length) {
      // Remove the "/" if user is backspacing through it
      let newText = text;
      if (text.length === 2 && text.endsWith("/")) {
        newText = text.slice(0, -1); // Remove the "/"
      }
      setExpiryDate(newText);
      onPaymentDataChange({ cardNumber, expiryDate: newText, cvv });
      return;
    }

    // Remove any non-numeric characters
    const numbersOnly = text.replace(/\D/g, "");

    if (numbersOnly.length > 4) {
      return;
    }

    let formatted = numbersOnly;

    // Add "/" after 2 digits
    if (numbersOnly.length >= 2) {
      formatted = numbersOnly.slice(0, 2) + "/" + numbersOnly.slice(2);
    }

    setExpiryDate(formatted);
    onPaymentDataChange({ cardNumber, expiryDate: formatted, cvv });
  };

  const handleCvvChange = (text: string) => {
    // Only allow numeric input
    const numbersOnly = text.replace(/\D/g, "");

    if (numbersOnly.length > 4) {
      return;
    }

    setCvv(numbersOnly);
    onPaymentDataChange({ cardNumber, expiryDate, cvv: numbersOnly });
  };

  return (
    <View style={styles.paymentDetailsSection}>
      {/* Header */}
      <View style={styles.paymentDetailsHeader}>
        <View style={styles.headerLeft}>
          <CreditCardIcon size={20} color="orange" />
          <Text style={styles.headerTitle}>Payment Method</Text>
        </View>
      </View>

      {/* Card number */}
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 14, fontWeight: "bold", color: "black" }}>
          Card number
        </Text>
        <TextInput
          style={[styles.textInput, errors.cardNumber && styles.inputError]}
          placeholder="1234 5678 9012 3456"
          textContentType="creditCardNumber"
          keyboardType="numeric"
          value={cardNumber}
          onChangeText={handleCardNumberChange}
        />
        {errors.cardNumber && (
          <View style={styles.errorContainer}>
            <ExclamationCircleIcon size={16} color="#DC2626" />
            <Text style={styles.errorText}>{errors.cardNumber}</Text>
          </View>
        )}

        {/* Expiry date + CVV */}
        <View
          style={{
            gap: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ gap: 8, flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: "bold", color: "black" }}>
              Expiry date
            </Text>
            <TextInput
              style={[styles.textInput, errors.expiryDate && styles.inputError]}
              placeholder="MM/YY"
              textContentType="creditCardExpiration"
              value={expiryDate}
              onChangeText={handleExpiryDateChange}
            />
          </View>
          <View style={{ gap: 8, flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: "bold", color: "black" }}>
              CVV
            </Text>
            <TextInput
              style={[styles.textInput, errors.cvv && styles.inputError]}
              placeholder="123"
              value={cvv}
              textContentType="creditCardSecurityCode"
              keyboardType="numeric"
              onChangeText={handleCvvChange}
            />
          </View>
        </View>

        {/* Security Message */}
        <View style={styles.securityMessage}>
          <CreditCardIcon size={20} color="#4F46E5" />
          <Text style={styles.securityText}>
            Your payment is secured by Stripe. We never store your payment
            information.
          </Text>
        </View>
      </View>
    </View>
  );
};

const PaymentTaskForm = ({ taskId }: { taskId: string }) => {
  const dispatch = useAppDispatch();
  const { id, accessToken } = useAppSelector((state) => state.userSliceReducer);
  const paymentTask = useAppSelector((state) =>
    state.paymentTaskSliceReducer.householdPaymentTasks.find(
      (task) => task.id === taskId
    )
  );

  const [paymentData, setPaymentData] = useState<PaymentFormData>({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [paymentErrors, setPaymentErrors] = useState<PaymentFormErrors>({});
  const [isProcessing, setIsProcessing] = useState(false);

  // Check if user has already paid
  const hasUserPaid = paymentTask?.paymentShares?.some(
    (share) => share.userId === id && share.status === "PAID"
  );

  const validatePaymentForm = (): boolean => {
    const errors: PaymentFormErrors = {};

    // Validate card number (should be 16 digits)
    const cardNumberDigits = paymentData.cardNumber.replace(/\s/g, "");
    if (!cardNumberDigits || cardNumberDigits.length !== 16) {
      errors.cardNumber = "Please enter a valid 16-digit card number";
    }

    // Validate expiry date (should be MM/YY format)
    if (
      !paymentData.expiryDate ||
      !/^\d{2}\/\d{2}$/.test(paymentData.expiryDate)
    ) {
      errors.expiryDate = "Please enter expiry date in MM/YY format";
    }

    // Validate CVV (should be 3-4 digits)
    if (!paymentData.cvv || !/^\d{3,4}$/.test(paymentData.cvv)) {
      errors.cvv = "Please enter a valid CVV";
    }

    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePayment = async () => {
    if (isProcessing || hasUserPaid) return;

    if (!validatePaymentForm()) {
      Alert.alert(
        "Invalid Payment Details",
        "Please check your payment information and try again."
      );
      return;
    }

    setIsProcessing(true);

    try {
      // Mark the payment share as paid
      const response = await markPaymentShareAsPaid(taskId, id, accessToken);

      if (!response) {
        Alert.alert(
          "Payment Failed",
          "There was an error processing your payment. Please try again or contact support if the problem persists."
        );
        return;
      }

      if (paymentTask) {
        const updatedPaymentShares = paymentTask.paymentShares?.map((share) =>
          share.userId === id
            ? { ...share, status: "PAID", paidAt: new Date().toISOString() }
            : share
        );

        dispatch(
          updatePaymentTask({
            ...paymentTask,
            paymentShares: updatedPaymentShares,
          })
        );
      }
      Alert.alert(
        "Payment Successful!",
        `Your payment of ${CurrencyUtils.formatForDisplay(
          paymentTask?.amount || 0
        )} has been processed successfully.`,
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error("Payment error:", error);
      Alert.alert(
        "Payment Failed",
        "There was an error processing your payment. Please try again or contact support if the problem persists."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentDataChange = (data: PaymentFormData) => {
    setPaymentData(data);
    // Clear errors when user starts typing
    if (Object.keys(paymentErrors).length > 0) {
      setPaymentErrors({});
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PaymentDetailsSection taskId={taskId} />
        <PaymentSection
          onPaymentDataChange={handlePaymentDataChange}
          errors={paymentErrors}
        />
      </ScrollView>
      <View style={styles.footerBar}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.payButton,
            (isProcessing || hasUserPaid) && styles.payButtonDisabled,
          ]}
          onPress={handlePayment}
          disabled={isProcessing || hasUserPaid}
        >
          <Text
            style={[
              styles.payButtonText,
              (isProcessing || hasUserPaid) && styles.payButtonTextDisabled,
            ]}
          >
            {isProcessing ? "Processing..." : hasUserPaid ? "Paid" : "Pay"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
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
    paddingTop: 16,
    paddingBottom: 24,
    gap: 16,
  },
  paymentDetailsSection: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  paymentDetailsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  orangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F97316",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 16,
  },
  titleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  categoryBadge: {
    backgroundColor: "#22C55E",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  categoryText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  infoSection: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
    paddingVertical: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#6B7280",
  },
  amountSection: {
    paddingTop: 16,
    gap: 12,
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amountLabel: {
    fontSize: 14,
    color: "#374151",
  },
  yourAmountLabel: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "bold",
  },
  amountValue: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  yourAmount: {
    marginTop: 4,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
    fontWeight: "bold",
  },
  yourAmountValue: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "600",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
  },
  securityMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 16,
    backgroundColor: "#EEF2FF",
    borderRadius: 8,
    marginTop: 16,
  },
  securityText: {
    color: "#4F46E5",
    flex: 1,
  },
  footerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  payButton: {
    flex: 1,
    backgroundColor: "#4F46E5",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  payButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  payButtonTextDisabled: {
    color: "#6B7280",
  },
  inputError: {
    borderColor: "#DC2626",
    borderWidth: 2,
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

export default PaymentTaskForm;
