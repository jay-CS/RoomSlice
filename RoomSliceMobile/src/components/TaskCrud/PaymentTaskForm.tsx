import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { DateUtils, CurrencyUtils } from "../../utils/utils";
import {
  CalendarIcon,
  UserIcon,
  ShoppingCartIcon,
  CreditCardIcon,
} from "react-native-heroicons/outline";
import { router } from "expo-router";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import {
  markPaymentShareAsPaid,
  createPaymentIntent,
} from "../../api/PaymentTaskApi";
import { updatePaymentTask } from "../../redux/paymentTaskSlice/paymentTaskSlice";
import { useStripe, CardForm } from "@stripe/stripe-react-native";

const PaymentDetailsSection = ({
  taskId,
  paidByName,
}: {
  taskId: string;
  paidByName: string;
}) => {
  const paymentTask = useAppSelector((state) =>
    state.paymentTaskSliceReducer.householdPaymentTasks.find(
      (task) => task.id === taskId
    )
  );

  const color = "orange";
  const parsedDate = DateUtils.parseIsoDate(paymentTask?.dueAt || "");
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
            ${paymentTask?.totalAmountCents.toFixed(2)}
          </Text>
        </View>
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>
            Split {paymentTask?.paymentShares?.length} ways:
          </Text>
          <Text style={styles.amountValue}>${splitAmount.toFixed(2)}</Text>
        </View>
        <View style={[styles.amountRow, styles.yourAmount]}>
          <Text style={styles.yourAmountLabel}>Your Amount:</Text>
          <Text style={styles.yourAmountValue}>${splitAmount.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
};

// const PaymentSection = ({
//   cardDetails,
//   onCardChange,
// }: {
//   cardDetails: any;
//   onCardChange: (details: any) => void;
// }) => {
//   return (
//     <View style={styles.paymentDetailsSection}>
//       {/* Header */}
//       <View style={styles.paymentDetailsHeader}>
//         <View style={styles.headerLeft}>
//           <CreditCardIcon size={20} color="orange" />
//           <Text style={styles.headerTitle}>Payment Method</Text>
//         </View>
//       </View>

//       {/* Stripe Card Field */}
//       <View style={{ gap: 8 }}>
//         <Text style={{ fontSize: 14, fontWeight: "bold", color: "black" }}>
//           Card Details
//         </Text>
//         <CardField
//           postalCodeEnabled={false}
//           placeholders={{
//             number: "4242 4242 4242 4242",
//             expiration: "MM/YY",
//             cvc: "CVV",
//           }}
//           cardStyle={{
//             backgroundColor: "#FFFFFF",
//             textColor: "#000000",
//             borderWidth: 1,
//             borderColor: "#D1D5DB",
//             borderRadius: 8,
//           }}
//           style={{
//             width: "100%",
//             height: 50,
//             marginVertical: 8,
//           }}
//           onCardChange={onCardChange}
//         />

//         {/* Security Message */}
//         <View style={styles.securityMessage}>
//           <CreditCardIcon size={20} color="#4F46E5" />
//           <Text style={styles.securityText}>
//             Your payment is secured by Stripe. We never store your payment
//             information.
//           </Text>
//         </View>
//       </View>
//     </View>
//   );
// };
const PaymentSection = ({
  onCardComplete,
}: {
  onCardComplete: (isComplete: boolean) => void;
}) => {
  return (
    <View style={styles.paymentDetailsSection}>
      {/* Header */}
      <View style={styles.paymentDetailsHeader}>
        <View style={styles.headerLeft}>
          <CreditCardIcon size={20} color="orange" />
          <Text style={styles.headerTitle}>Payment Method</Text>
        </View>
      </View>

      {/* Stripe Card Form - Separate fields like your original! */}
      <CardForm
        autofocus
        cardStyle={{
          borderColor: "#D1D5DB",
          borderWidth: 1,
          borderRadius: 8,
          textColor: "dark",
          fontSize: 16,
          placeholderColor: "red",
        }}
        style={{
          width: "100%",
          height: 200,
          marginVertical: 8,
        }}
        onFormComplete={(cardDetails) => {
          onCardComplete(cardDetails.complete);
        }}
      />

      {/* Security Message */}
      <View style={styles.securityMessage}>
        <CreditCardIcon size={20} color="#4F46E5" />
        <Text style={styles.securityText}>
          Your payment is secured by Stripe. We never store your payment
          information.
        </Text>
      </View>
    </View>
  );
};

const PaymentTaskForm = ({ taskId }: { taskId: string }) => {
  const dispatch = useAppDispatch();
  const { id, accessToken, user, roomates } = useAppSelector(
    (state) => state.userSliceReducer
  );
  const paymentTask = useAppSelector((state) =>
    state.paymentTaskSliceReducer.householdPaymentTasks.find(
      (task) => task.id === taskId
    )
  );

  const { confirmPayment } = useStripe();
  const [isCardComplete, setIsCardComplete] = useState(false); // Changed from cardDetails
  const [isProcessing, setIsProcessing] = useState(false);

  // Check if user has already paid
  const hasUserPaid = paymentTask?.paymentShares?.some(
    (share) => share.userId === id && share.status === "paid"
  );
  const paidByName =
    paymentTask?.paidBy === id
      ? user.name || "Unknown"
      : roomates.find((roomate) => roomate.id === paymentTask?.paidBy)?.name;

  const handlePayment = async () => {
    if (!isCardComplete || isProcessing || hasUserPaid) {
      Alert.alert("Error", "Please enter valid card details");
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Call your backend to create a payment intent
      const { clientSecret, paymentShareId } = await createPaymentIntent(
        taskId,
        id,
        accessToken
      );

      // 2. Confirm the payment with Stripe (CardForm handles the card data)
      const { error, paymentIntent } = await confirmPayment(clientSecret, {
        paymentMethodType: "Card",
      });

      if (error) {
        Alert.alert("Payment Failed", error.message);
        setIsProcessing(false);
        return;
      }

      // 3. Update backend that payment was successful
      if (paymentIntent?.status === "Succeeded") {
        await markPaymentShareAsPaid(paymentShareId, accessToken);

        // Update Redux state
        if (paymentTask) {
          const updatedPaymentShares = paymentTask.paymentShares?.map((share) =>
            share.userId === id
              ? { ...share, status: "paid", paidAt: new Date().toISOString() }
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
            paymentTask?.totalAmountCents || 0
          )} has been processed successfully.`,
          [
            {
              text: "OK",
              onPress: () => router.push("/(tabs)/home"),
            },
          ]
        );
      }
    } catch (error) {
      console.error("Payment error:", error);
      Alert.alert(
        "Payment Failed",
        "There was an error processing your payment."
      );
    } finally {
      setIsProcessing(false);
    }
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
        <PaymentDetailsSection taskId={taskId} paidByName={paidByName || ""} />
        <PaymentSection onCardComplete={setIsCardComplete} />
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
            (isProcessing || hasUserPaid || !isCardComplete) &&
              styles.payButtonDisabled,
          ]}
          onPress={handlePayment}
          disabled={isProcessing || hasUserPaid || !isCardComplete}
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
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: -8,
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
    paddingBottom: 16,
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
});

export default PaymentTaskForm;
