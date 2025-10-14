import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  MagnifyingGlassIcon,
  ClockIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ChevronUpIcon,
  ChevronDownIcon,
} from "react-native-heroicons/outline";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import {
  getTaskCounts,
  getUserTasks,
  getUserPaymentTasks,
  filterTasks,
  filterPaymentTasks,
  getTaskCategoryIcon,
  getTaskCategoryColor,
} from "../../utils/utils";
import TaskCard from "../Home/TaskCard";
import PaymentTaskCard from "../Home/PaymentTaskCard";
import { Task, PaymentTask } from "../../../types/types";

const { width } = Dimensions.get("window");

interface TaskCategoryProps {
  title: string;
  subtitle: string;
  count: number;
  icon: React.ComponentType<any>;
  color: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const TaskCategory: React.FC<TaskCategoryProps> = ({
  title,
  subtitle,
  count,
  icon: Icon,
  color,
  isExpanded,
  onToggle,
  children,
}) => (
  <View style={styles.categoryContainer}>
    <TouchableOpacity style={styles.categoryHeader} onPress={onToggle}>
      <View style={styles.categoryHeaderLeft}>
        <View style={[styles.iconContainer, { backgroundColor: color }]}>
          <Icon size={20} color="white" />
        </View>
        <View style={styles.categoryTextContainer}>
          <Text style={styles.categoryTitle}>{title}</Text>
          <Text style={styles.categorySubtitle}>{subtitle}</Text>
        </View>
      </View>
      <View style={styles.categoryHeaderRight}>
        <Text style={styles.categoryCount}>{count}</Text>
        {isExpanded ? (
          <ChevronUpIcon size={20} color="#374151" />
        ) : (
          <ChevronDownIcon size={20} color="#374151" />
        )}
      </View>
    </TouchableOpacity>
    {isExpanded && <View style={styles.categoryContent}>{children}</View>}
  </View>
);

interface SummaryCardProps {
  count: number;
  label: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ count, label }) => (
  <View style={styles.summaryCard}>
    <Text style={styles.summaryCount}>{count}</Text>
    <Text style={styles.summaryLabel}>{label}</Text>
  </View>
);

const EmptyState: React.FC<{
  icon: React.ComponentType<any>;
  message: string;
}> = ({ icon: Icon, message }) => (
  <View style={styles.emptyState}>
    <Icon size={48} color="#D1D5DB" />
    <Text style={styles.emptyStateText}>{message}</Text>
  </View>
);

export const TasksPage: React.FC = () => {
  const { householdTasks, householdPaymentTasks, userId } = useAppSelector(
    (state) => ({
      householdTasks: state.taskSliceReducer.householdTasks,
      householdPaymentTasks:
        state.paymentTaskSliceReducer.householdPaymentTasks,
      userId: state.userSliceReducer.id,
    })
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategories, setExpandedCategories] = useState({
    active: true,
    payments: true,
    completed: false,
  });

  // Filter to only user's tasks and payment tasks
  const userTasks = getUserTasks(householdTasks, userId);
  const userPaymentTasks = getUserPaymentTasks(householdPaymentTasks, userId);

  const taskCounts = getTaskCounts(userTasks, userPaymentTasks, userId);

  const filteredTasks = filterTasks(userTasks, searchTerm);
  const filteredPaymentTasks = filterPaymentTasks(userPaymentTasks, searchTerm);

  const activeTasks = filteredTasks.filter((task) => task.status === "OPEN");
  const activePaymentTasks = filteredPaymentTasks.filter(
    (task) =>
      task.paymentShares?.some((share) => share.status === "UNPAID") || false
  );
  const completedTasks = filteredTasks.filter(
    (task) => task.status === "COMPLETED"
  );
  const completedPaymentTasks = filteredPaymentTasks.filter(
    (task) =>
      task.paymentShares?.every((share) => share.status === "PAID") || false
  );

  const toggleCategory = (category: keyof typeof expandedCategories) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <View style={styles.container}>
      {/* Header with gradient */}
      <LinearGradient
        colors={["#8B5CF6", "#EC4899", "#F59E0B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          {/* Logo and Title Row */}
          <View style={styles.titleRow}>
            <View style={styles.appIconContainer}>
              <CheckCircleIcon size={28} color="white" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>My Tasks</Text>
              <Text style={styles.headerSubtitle}>
                {taskCounts.total} total items
              </Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <MagnifyingGlassIcon
              size={20}
              color="#9CA3AF"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search tasks and payments..."
              placeholderTextColor="#9CA3AF"
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
          </View>

          {/* Summary Cards */}
          <View style={styles.summaryContainer}>
            <SummaryCard count={taskCounts.active} label="Active" />
            <SummaryCard count={taskCounts.payments} label="Payments" />
            <SummaryCard count={taskCounts.done} label="Completed" />
          </View>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TaskCategory
          title="Active Tasks"
          subtitle={`${activeTasks.length + activePaymentTasks.length} items`}
          count={activeTasks.length + activePaymentTasks.length}
          icon={ClockIcon}
          color="#8B5CF6"
          isExpanded={expandedCategories.active}
          onToggle={() => toggleCategory("active")}
        >
          {activeTasks.length === 0 && activePaymentTasks.length === 0 ? (
            <EmptyState icon={ClockIcon} message="No active tasks found" />
          ) : (
            <View style={styles.tasksList}>
              {activeTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {activePaymentTasks.map((paymentTask) => (
                <PaymentTaskCard key={paymentTask.id} task={paymentTask} />
              ))}
            </View>
          )}
        </TaskCategory>

        <TaskCategory
          title="Payment Tasks"
          subtitle={`${activePaymentTasks.length} items`}
          count={activePaymentTasks.length}
          icon={CurrencyDollarIcon}
          color="#10B981"
          isExpanded={expandedCategories.payments}
          onToggle={() => toggleCategory("payments")}
        >
          {activePaymentTasks.length === 0 ? (
            <EmptyState
              icon={CurrencyDollarIcon}
              message="No pending payments found"
            />
          ) : (
            <View style={styles.tasksList}>
              {activePaymentTasks.map((paymentTask) => (
                <PaymentTaskCard key={paymentTask.id} task={paymentTask} />
              ))}
            </View>
          )}
        </TaskCategory>

        <TaskCategory
          title="Recently Completed"
          subtitle={`${
            completedTasks.length + completedPaymentTasks.length
          } items`}
          count={completedTasks.length + completedPaymentTasks.length}
          icon={CheckCircleIcon}
          color="#10B981"
          isExpanded={expandedCategories.completed}
          onToggle={() => toggleCategory("completed")}
        >
          {completedTasks.length === 0 && completedPaymentTasks.length === 0 ? (
            <EmptyState
              icon={CheckCircleIcon}
              message="No completed tasks found"
            />
          ) : (
            <View style={styles.tasksList}>
              {completedTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {completedPaymentTasks.map((paymentTask) => (
                <PaymentTaskCard key={paymentTask.id} task={paymentTask} />
              ))}
            </View>
          )}
        </TaskCategory>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingTop: 64,
    paddingHorizontal: 20,
    paddingBottom: 24,
    marginBottom: 16,
  },
  headerContent: {
    alignItems: "flex-start",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    alignSelf: "stretch",
  },
  appIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerTextContainer: {
    alignItems: "flex-start",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "white",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    width: width - 80,
    marginBottom: 12,
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#374151",
  },
  summaryContainer: {
    flexDirection: "row",
    paddingHorizontal: 0,
    paddingTop: 8,
    paddingBottom: 0,
    gap: 8,
    alignSelf: "flex-start",
    width: width - 80,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#F8BBD9", // Light pink background
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryCount: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#374151", // Dark gray for better contrast on light pink
    marginBottom: 2,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151", // Dark gray for better contrast on light pink
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  categoryContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  categoryHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  categoryTextContainer: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 2,
  },
  categorySubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  categoryHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  categoryCount: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginRight: 8,
  },
  categoryContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  tasksList: {
    gap: 12,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#9CA3AF",
    marginTop: 12,
    textAlign: "center",
  },
});
