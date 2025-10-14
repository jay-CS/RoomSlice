import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { useAppSelector } from "../../src/redux/hooks";
import { Task } from "../../types/types";
import FormPageContainer from "../../src/components/common/FormPageContainer";
import UpdateTaskForm from "../../src/components/TaskCrud/UpdateTaskForm";
import { View, Text, ActivityIndicator } from "react-native";

const UpdateTaskPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const householdTasks = useAppSelector(
    (state) => state.taskSliceReducer.householdTasks
  );
  const ownedTasks = useAppSelector(
    (state) => state.taskSliceReducer.ownedTasks
  );
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // Look for the task in both household tasks and owned tasks
      const foundTask = [...householdTasks, ...ownedTasks].find(
        (t) => t.id === id
      );
      setTask(foundTask || null);
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [id, householdTasks, ownedTasks]);

  if (loading) {
    return (
      <FormPageContainer title="Loading..." subtitle="Fetching task details">
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color="#7c3aed" />
          <Text style={{ marginTop: 16, color: "#6B7280" }}>
            Loading task...
          </Text>
        </View>
      </FormPageContainer>
    );
  }

  if (!task) {
    return (
      <FormPageContainer
        title="Task Not Found"
        subtitle="The requested task could not be found"
      >
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "#6B7280", textAlign: "center" }}>
            The task you're trying to edit doesn't exist or you don't have
            permission to edit it.
          </Text>
        </View>
      </FormPageContainer>
    );
  }

  return (
    <FormPageContainer
      title="Update Task"
      subtitle="Edit task details and assignments"
    >
      <UpdateTaskForm task={task} />
    </FormPageContainer>
  );
};

export default UpdateTaskPage;
