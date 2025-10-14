import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import TaskCard from "./TaskCard";
import {
  ListBulletIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "react-native-heroicons/outline";
import { Button } from "../../utils/utils";
import { router } from "expo-router";
import { useAppSelector } from "../../redux/hooks";

const TaskCardListHeader = ({
  isExpanded,
  onToggle,
  onAddTask,
}: {
  isExpanded: boolean;
  onToggle: () => void;
  onAddTask: () => void;
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: 16,
          gap: 8,
        }}
      >
        <ListBulletIcon size={12} color="#000000" />
        <Text style={{ fontSize: 14, fontWeight: "bold", color: "#000000" }}>
          Tasks and Chores
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          padding: 16,
        }}
      >
        <Button title="Add Task" onPress={onAddTask} />
        <TouchableOpacity onPress={onToggle} style={{ padding: 4 }}>
          {isExpanded ? (
            <ChevronUpIcon size={20} color="#000000" />
          ) : (
            <ChevronDownIcon size={20} color="#000000" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const TaskCardList = () => {
  const tasks = useAppSelector(
    (state) => state.taskSliceReducer.householdTasks
  );
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCompletedExpanded, setIsCompletedExpanded] = useState(false);

  // Separate active and completed tasks
  const activeTasks = tasks.filter((task) => task.status !== "COMPLETED");
  const completedTasks = tasks.filter((task) => task.status === "COMPLETED");

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleCompletedToggle = () => {
    setIsCompletedExpanded(!isCompletedExpanded);
  };

  const handleAddTask = () => {
    router.push("/task-pages/CreateUpdateTaskPage");
  };

  return (
    <View
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "white", // White background like in design
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <TaskCardListHeader
        isExpanded={isExpanded}
        onToggle={handleToggle}
        onAddTask={handleAddTask}
      />
      {isExpanded && (
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 4,
            paddingBottom: 16,
          }}
        >
          {/* Active Tasks */}
          {activeTasks.length > 0 && (
            <View style={{ gap: 8, marginBottom: 16 }}>
              {activeTasks.map((task) => (
                <TaskCard key={task.id} task={{ ...task }} />
              ))}
            </View>
          )}

          {/* Completed Tasks Section */}
          {completedTasks.length > 0 && (
            <View>
              {/* Completed Tasks Header */}
              <TouchableOpacity
                onPress={handleCompletedToggle}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  backgroundColor: "#F3F4F6",
                  borderRadius: 8,
                  marginBottom: isCompletedExpanded ? 8 : 0,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#6B7280",
                  }}
                >
                  Completed ({completedTasks.length})
                </Text>
                {isCompletedExpanded ? (
                  <ChevronUpIcon size={16} color="#6B7280" />
                ) : (
                  <ChevronDownIcon size={16} color="#6B7280" />
                )}
              </TouchableOpacity>

              {/* Completed Tasks List */}
              {isCompletedExpanded && (
                <View style={{ gap: 8 }}>
                  {completedTasks.map((task) => (
                    <TaskCard key={task.id} task={{ ...task }} />
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Empty State */}
          {activeTasks.length === 0 && completedTasks.length === 0 && (
            <View style={{ paddingVertical: 24, alignItems: "center" }}>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>
                No tasks yet. Create your first task!
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default TaskCardList;
