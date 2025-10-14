import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Task } from "../../../types/types";
import {
  CheckCircleIcon,
  UserIcon,
  ClockIcon,
  UsersIcon,
  PencilIcon,
} from "react-native-heroicons/outline";
import {
  DateUtils,
  getFrequencyColor,
  getPriorityColor,
} from "../../utils/utils";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import BaseCard from "../common/BaseCard";
import Badge from "../common/Badge";
import { router } from "expo-router";
import { completeTask as completeTaskApi } from "../../api/TaskApi";
import { completeTask } from "../../redux/taskSlice/taskSlice";

const TaskCard = ({ task }: { task: Task }) => {
  const dispatch = useAppDispatch();
  const { user, id, roomates, accessToken } = useAppSelector(
    (state) => state.userSliceReducer
  );
  const { description, priority, title, dueAt } = task;
  const priorityColor = getPriorityColor(priority || "normal");

  // Permission logic
  const canEdit = task.createdBy === id; // Only task creator can edit
  const canComplete = task.assignees.some(
    (assignee) => assignee.assignee === id
  );

  // Only assigned users can complete
  const isCompleted = task.status === "COMPLETED";

  // Get assignee names - create a combined lookup including current user
  const allHouseholdMembers = [
    ...roomates,
    // Add current user if not already in roomates
    ...(roomates.some((r) => r.id === id)
      ? []
      : [{ id, name: user.name, image: user.image }]),
  ];

  const assigneeNames = task.assignees
    .map((assignee) => {
      const member = allHouseholdMembers.find(
        (m) => m.id === assignee.assignee
      );
      const name = member?.name || "Unknown";
      return name;
    })
    .join(", ");

  // Handler functions
  const handleEdit = () => {
    if (canEdit && !isCompleted) {
      router.push(`/task-pages/UpdateTaskPage?id=${task.id}`);
    }
  };

  const handleComplete = async () => {
    if (canComplete && !isCompleted) {
      try {
        await completeTaskApi(task.id, accessToken);
        dispatch(completeTask(task.id));
      } catch (error) {
        console.error("Failed to complete task:", error);
        // TODO: Show error message to user
      }
    }
  };

  return (
    <BaseCard
      variant="default"
      padding="medium"
      borderRadius="small"
      borderLeftColor={priorityColor}
      borderLeftWidth={4}
    >
      <View style={styles.content}>
        {/* Title section */}
        <View style={styles.titleSection}>
          <TouchableOpacity
            onPress={handleComplete}
            disabled={!canComplete || isCompleted}
            style={{ opacity: canComplete && !isCompleted ? 1 : 0.3 }}
          >
            <CheckCircleIcon
              size={16}
              color={isCompleted ? "#10B981" : "#000080"}
            />
          </TouchableOpacity>
          <Text style={[styles.title, isCompleted && styles.completedTitle]}>
            {title}
          </Text>
          {canEdit && !isCompleted && (
            <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
              <PencilIcon size={14} color="#6B7280" />
            </TouchableOpacity>
          )}
        </View>

        {/* Info section */}
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <UserIcon size={12} color="#6B7280" />
            <Text style={styles.infoText}>
              Created by:{" "}
              {task.createdBy === id
                ? user.name
                : roomates.find((roomate) => roomate.id === task.createdBy)
                    ?.name}
            </Text>
          </View>

          {task.assignees.length > 0 && (
            <View style={styles.infoItem}>
              <UsersIcon size={12} color="#6B7280" />
              <Text style={styles.infoText}>Assigned to: {assigneeNames}</Text>
            </View>
          )}

          {dueAt && (
            <View style={styles.infoItem}>
              <ClockIcon size={12} color="#6B7280" />
              <Text style={styles.infoText}>
                Due: {DateUtils.parseIsoDate(dueAt)?.toLocaleDateString()}
              </Text>
            </View>
          )}
        </View>

        {description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>
        )}

        {/* Frequency badge */}
        {/* <Badge
          text="Daily"
          variant="info"
          size="medium"
          icon={<ClockIcon size={12} color={frequencyColors.color} />}
          style={{
            backgroundColor: frequencyColors.backgroundColor,
            marginTop: 8,
          }}
          textStyle={{ color: frequencyColors.color }}
        /> */}
      </View>
    </BaseCard>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#6B7280",
  },
  editButton: {
    padding: 4,
    marginLeft: "auto",
  },
  infoSection: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 4,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 12,
    color: "#6B7280",
  },
  descriptionContainer: {
    alignItems: "center",
    flexWrap: "wrap",
    backgroundColor: "#f9f9f9",
    padding: 8,
    borderRadius: 8,
    overflow: "hidden",
    marginVertical: 4,
  },
  descriptionText: {
    fontSize: 12,
    color: "#6B7280",
  },
});

export default TaskCard;
