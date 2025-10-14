import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";

import FormPageContainer from "../../src/components/common/FormPageContainer";
import UpdatePaymentTaskForm from "../../src/components/TaskCrud/UpdatePaymentTaskForm";
import { RootState } from "../../src/redux/store";

const UpdatePaymentTaskPage = () => {
  const { taskId } = useLocalSearchParams<{ taskId: string }>();

  const task = useSelector((state: RootState) =>
    state.paymentTaskSliceReducer.householdPaymentTasks.find(
      (task) => task.id === taskId
    )
  );
  return (
    <FormPageContainer
      title="Update Payment"
      subtitle="Review and adjust your payment task"
    >
      {task ? (
        <UpdatePaymentTaskForm task={task} />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Payment task not found</Text>
        </View>
      )}
    </FormPageContainer>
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

export default UpdatePaymentTaskPage;
