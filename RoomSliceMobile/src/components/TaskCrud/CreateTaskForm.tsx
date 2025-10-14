import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { TASK_PRIORITY, TASK_STATUS } from "../../utils/constants";
import { ExclamationCircleIcon } from "react-native-heroicons/outline";
import { router } from "expo-router";
import {
  TASK_FIELD_TITLE_MAX_LENGTH,
  TASK_FIELD_DESCRIPTION_MAX_LENGTH,
} from "../../utils/constants";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { createTask } from "../../redux/taskSlice/taskSlice";
import { DateType } from "react-native-ui-datepicker";
import { DueDateCalendar } from "../common/DueDateCalendar";
import CheckboxList from "../common/CheckboxList";
import * as TaskApi from "../../api/TaskApi";
import { CreateTaskRequest, Task } from "../../../types/types";
import { DateUtils } from "../../utils/utils";
import FormFooter from "../common/FormFooter";
import PriorityDropdown from "./PriorityDropdown";

interface FormErrors {
  title?: string;
  description?: string;
  assignTo?: string;
}

const CreateTaskForm = () => {
  const dispatch = useAppDispatch();
  const userState = useAppSelector((state) => state.userSliceReducer);
  const { roomates, id, household } = userState;
  const today = new Date();

  // Form state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskAssignTo, setTaskAssignTo] = useState<string[]>([]);
  const [taskPriority, setTaskPriority] =
    useState<keyof typeof TASK_PRIORITY>("HIGH");
  const [taskStartDate, setTaskStartDate] = useState<DateType | null>(today);
  const accessToken = useAppSelector(
    (state) => state.userSliceReducer.accessToken
  );

  const [priorityPickerOpen, setPriorityPickerOpen] = useState(false);

  // Error state + submitting state
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!taskTitle.trim()) {
      newErrors.title = "Title is required";
    } else if (taskTitle.length > TASK_FIELD_TITLE_MAX_LENGTH) {
      newErrors.title = `Title must be less than ${TASK_FIELD_TITLE_MAX_LENGTH} characters`;
    }

    if (taskAssignTo.length === 0) {
      newErrors.assignTo = "Please select a roommate";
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
      // Create the task request for the API
      const taskRequest: CreateTaskRequest = {
        title: taskTitle,
        description: taskDescription || undefined,
        dueAt: DateUtils.formatToIsoString(taskStartDate as Date),
        status: "OPEN" as keyof typeof TASK_STATUS,
        priority: taskPriority,
        category: "Other",
        householdId: household.id,
        createdBy: id,
        assignedTo: taskAssignTo,
      };

      // Call the API to create the task
      const response = await TaskApi.createTask(taskRequest, accessToken);
      const assignees = response.assignees.map((assignee) => ({
        assignee: assignee.assignee,
        assignedAt: assignee.assignedAt,
        completed: assignee.completed,
      }));

      if (!response) {
        throw new Error("Failed to create task");
      }

      const newTask: Task = {
        ...response,
        completed: false,
      };

      // Dispatch to Redux store
      dispatch(createTask(newTask));

      Alert.alert("Success", "Task created successfully");
      router.back();
    } catch (error) {
      console.error("Error creating task:", error);
      Alert.alert("Error", "Failed to create task");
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
        {/* Task Title + Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Task Title*</Text>
          <TextInput
            placeholder="e.g. Clean the bathroom"
            value={taskTitle}
            onChangeText={setTaskTitle}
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

        {/* Assign to */}
        <CheckboxList
          label="Assign to"
          items={roomates
            .filter((roomate) => roomate.id !== id) // Exclude current user
            .map((roomate) => ({
              key: roomate.id,
              label: roomate.name,
              value: roomate.id,
            }))}
          selectedValues={taskAssignTo}
          onSelectionChange={setTaskAssignTo}
          error={errors.assignTo}
        />

        {/* Task Frequency */}
        {/* <FrequencyDropdown
          value={taskFrequency}
          setValue={(value) =>
            setTaskFrequency(value as keyof typeof TASK_FREQUENCIES)
          }
          open={frequencyPickerOpen}
          setOpen={setFrequencyPickerOpen}
        /> */}

        {/* Task Priority */}
        <PriorityDropdown
          value={taskPriority}
          setValue={(value) =>
            setTaskPriority(value as keyof typeof TASK_PRIORITY)
          }
          open={priorityPickerOpen}
          setOpen={setPriorityPickerOpen}
        />

        {/* Task Due Date */}
        <DueDateCalendar
          inputLabel="Due Date*"
          dueDate={taskStartDate}
          setDueDate={setTaskStartDate}
        />

        {/* Task Description + Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Task Description</Text>
          <TextInput
            placeholder="Add any additional details..."
            value={taskDescription}
            onChangeText={setTaskDescription}
            style={[styles.textInput, styles.textArea]}
            multiline
            numberOfLines={4}
            maxLength={TASK_FIELD_DESCRIPTION_MAX_LENGTH}
          />
        </View>
      </ScrollView>

      <FormFooter
        primaryButton={{
          title: "Create Task",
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
  scrollContent: {
    paddingHorizontal: 16,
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

export default CreateTaskForm;
