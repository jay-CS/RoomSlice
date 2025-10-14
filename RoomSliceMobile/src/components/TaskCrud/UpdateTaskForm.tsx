// UpdateTaskForm.tsx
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
import { TrashIcon } from "react-native-heroicons/outline";
import { router } from "expo-router";
import BaseDropdown from "../common/BaseDropdown";
import { DueDateCalendar } from "../common/DueDateCalendar";
import CheckboxList from "../common/CheckboxList";
import FormFooter from "../common/FormFooter";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Task } from "../../../types/types";
import { deleteTask, updateTask } from "../../redux/taskSlice/taskSlice";
import { TASK_STATUS, TASK_PRIORITY } from "../../utils/constants";
import { DateType } from "react-native-ui-datepicker";
import {
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from "../../api/TaskApi";
import { DateUtils } from "../../utils/utils";

// Priority dropdown items
const PRIORITY_DROPDOWN_ITEMS = [
  { label: "High", value: "HIGH" },
  { label: "Medium", value: "MEDIUM" },
  { label: "Normal", value: "NORMAL" },
  { label: "Low", value: "LOW" },
];

// Status dropdown items
const STATUS_DROPDOWN_ITEMS = [
  { label: "Pending", value: "PENDING" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Completed", value: "COMPLETED" },
];

const UpdateTaskForm = ({ task }: { task: Task }) => {
  const dispatch = useAppDispatch();
  const today = new Date();

  // Form state initialized with task data
  const [taskTitle, setTaskTitle] = useState(task?.title || "");
  const [taskDescription, setTaskDescription] = useState(
    task?.description || ""
  );
  const [taskPriority, setTaskPriority] = useState<keyof typeof TASK_PRIORITY>(
    task?.priority || "NORMAL"
  );
  const [taskStatus, setTaskStatus] = useState<keyof typeof TASK_STATUS>(
    task?.status || "PENDING"
  );
  const [taskAssignTo, setTaskAssignTo] = useState<string[]>([]);
  const [dueAt, setDueAt] = useState<DateType>(
    task?.dueAt ? DateUtils.parseIsoDateWithDefault(task.dueAt) : today
  );

  // Dropdown states
  const [priorityPickerOpen, setPriorityPickerOpen] = useState(false);
  const [statusPickerOpen, setStatusPickerOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const roomates = useAppSelector((state) => state.userSliceReducer.roomates);
  const currentUserId = useAppSelector((state) => state.userSliceReducer.id);
  const accessToken = useAppSelector(
    (state) => state.userSliceReducer.accessToken
  );

  // Initialize assignees when roomates are loaded
  React.useEffect(() => {
    if (task?.assignees && roomates.length > 0) {
      const assigneeNames = task.assignees
        .map((assignee) => {
          const roomate = roomates.find((r) => r.id === assignee.assignee);
          return roomate?.name;
        })
        .filter((name): name is string => name !== undefined); // Filter out undefined names
      setTaskAssignTo(assigneeNames);
    }
  }, [task?.assignees, roomates]);

  // Check if current user owns this task
  const isOwner = task.createdBy === currentUserId;

  // Check if task is completed (cannot be edited)
  const isCompleted = task.status === "COMPLETED";

  // If user doesn't own the task, show error
  if (!isOwner) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            You can only edit tasks that you created.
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

  // If task is completed, show read-only view
  if (isCompleted) {
    return (
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.completedContainer}>
            <Text style={styles.completedTitle}>Task Completed</Text>
            <Text style={styles.completedMessage}>
              This task has been completed and cannot be edited.
            </Text>

            {/* Read-only display of task details */}
            <View style={styles.readOnlySection}>
              <Text style={styles.readOnlyLabel}>Title</Text>
              <Text style={styles.readOnlyValue}>{task.title}</Text>
            </View>

            {task.description && (
              <View style={styles.readOnlySection}>
                <Text style={styles.readOnlyLabel}>Description</Text>
                <Text style={styles.readOnlyValue}>{task.description}</Text>
              </View>
            )}

            <View style={styles.readOnlySection}>
              <Text style={styles.readOnlyLabel}>Priority</Text>
              <Text style={styles.readOnlyValue}>
                {TASK_PRIORITY[task.priority]}
              </Text>
            </View>

            {task.assignees && task.assignees.length > 0 && (
              <View style={styles.readOnlySection}>
                <Text style={styles.readOnlyLabel}>Assigned To</Text>
                <Text style={styles.readOnlyValue}>
                  {task.assignees
                    .map((assignee) => assignee.assignee)
                    .join(", ")}
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        <FormFooter
          primaryButton={{
            title: "Go Back",
            onPress: () => router.back(),
            variant: "primary",
          }}
        />
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTaskApi(task.id, accessToken);
              dispatch(deleteTask(task.id));
              router.back();
            } catch (error) {
              console.error("Error deleting task:", error);
              Alert.alert("Error", "Failed to delete task. Please try again.");
            }
          },
        },
      ]
    );
  };

  const handleUpdate = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // Get assigned roommate IDs from names
      const assignedToIds = taskAssignTo
        .map((name) => roomates.find((roomate) => roomate.name === name)?.id)
        .filter(Boolean) as string[];

      const response = await updateTaskApi(
        task.id,
        {
          title: taskTitle,
          description: taskDescription || undefined,
          priority: taskPriority as keyof typeof TASK_PRIORITY,
          status: taskStatus as keyof typeof TASK_STATUS,
          dueAt: DateUtils.formatToIsoString(dueAt as Date),
          category: "Other",
          assignedTo: assignedToIds,
        },
        accessToken
      );

      if (!response) {
        throw new Error("Failed to update task");
      }

      // Create updated task with proper assignees structure
      const updatedTask: Task = {
        ...response, // Use the response from backend which has the correct structure
        completed: false,
      };

      dispatch(updateTask(updatedTask));
      Alert.alert("Success", "Task updated successfully");
      router.back();
    } catch (error) {
      console.error("Error updating task:", error);
      Alert.alert("Error", "Failed to update task. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Task Title */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Task Title*</Text>
          <TextInput
            value={taskTitle}
            onChangeText={setTaskTitle}
            style={styles.input}
            placeholder="Enter task title"
          />
        </View>

        {/* Task Description */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Task Description</Text>
          <TextInput
            value={taskDescription}
            onChangeText={setTaskDescription}
            style={[styles.input, styles.textArea]}
            placeholder="Add any additional details..."
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Assign to */}
        <CheckboxList
          label="Assign to"
          items={roomates
            .filter((roomate) => roomate.id !== currentUserId) // Exclude current user
            .map((roomate) => ({
              key: roomate.id,
              label: roomate.name,
              value: roomate.id,
            }))}
          selectedValues={taskAssignTo}
          onSelectionChange={setTaskAssignTo}
        />

        {/* Task Priority */}
        <BaseDropdown
          label="Task Priority"
          items={PRIORITY_DROPDOWN_ITEMS}
          value={taskPriority}
          setValue={(value) =>
            setTaskPriority(value as keyof typeof TASK_PRIORITY)
          }
          open={priorityPickerOpen}
          setOpen={setPriorityPickerOpen}
          placeholder="Select priority"
          isRequired
          zIndex={3000}
        />

        {/* Task Status */}
        <BaseDropdown
          label="Task Status"
          items={STATUS_DROPDOWN_ITEMS}
          value={taskStatus}
          setValue={(value) => setTaskStatus(value as keyof typeof TASK_STATUS)}
          open={statusPickerOpen}
          setOpen={setStatusPickerOpen}
          placeholder="Select status"
          isRequired
          zIndex={2000}
        />

        {/* Due Date */}
        <DueDateCalendar
          inputLabel="Due Date*"
          dueDate={dueAt}
          setDueDate={setDueAt}
        />

        {/* Delete Section */}
        <View style={styles.deleteSection}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <TrashIcon size={20} color="#DC2626" />
            <Text style={styles.deleteButtonText}>Delete Task</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <FormFooter
        primaryButton={{
          title: "Update Task",
          onPress: handleUpdate,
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
  scrollContent: {
    paddingHorizontal: 16,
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
  // Completed task styles
  completedContainer: {
    padding: 20,
    alignItems: "center",
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#059669",
    marginBottom: 12,
  },
  completedMessage: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 32,
  },
  readOnlySection: {
    width: "100%",
    marginBottom: 20,
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  readOnlyLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  readOnlyValue: {
    fontSize: 16,
    color: "#1F2937",
  },
});

export default UpdateTaskForm;
