import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

import FormPageContainer from "../../src/components/common/FormPageContainer";
import PaymentTaskForm from "../../src/components/TaskCrud/PaymentTaskForm";
import { StripeProvider } from "@stripe/stripe-react-native";
import { STRIPE_PUBLISHABLE_KEY } from "../../src/config/StripeConfig";

const PaymentTaskPage = () => {
  const { taskId } = useLocalSearchParams<{ taskId: string }>();

  return (
    <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY}>
      {taskId ? (
        <FormPageContainer
          title="Payment Details"
          subtitle="Track contributions and outstanding shares"
        >
          <PaymentTaskForm taskId={taskId} />
        </FormPageContainer>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Task not found</Text>
        </View>
      )}
    </StripeProvider>
  );
};

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateText: {
    fontSize: 16,
    color: "#4B5563",
  },
});

export default PaymentTaskPage;
