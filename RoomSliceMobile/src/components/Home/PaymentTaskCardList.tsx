import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import PaymentTaskCard from "./PaymentTaskCard";
import {
  ListBulletIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "react-native-heroicons/outline";
import { Button } from "../../utils/utils";
import { router } from "expo-router";
import { useAppSelector } from "../../redux/hooks";

const PaymentTaskCardListHeader = ({
  isExpanded,
  onToggle,
  onAddPayment,
}: {
  isExpanded: boolean;
  onToggle: () => void;
  onAddPayment: () => void;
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
        <ListBulletIcon size={12} color="#000000" fontWeight={"bold"} />
        <Text style={{ fontSize: 14, fontWeight: "bold", color: "#000000" }}>
          Pending Payments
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
        <Button title="Add Payment" onPress={onAddPayment} />
        <TouchableOpacity onPress={onToggle} style={{ padding: 4 }}>
          {isExpanded ? (
            <ChevronUpIcon size={20} color="#000000" fontWeight={"bold"} />
          ) : (
            <ChevronDownIcon size={20} color="#000000" fontWeight={"bold"} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PaymentTaskCardList = () => {
  const paymentTasks = useAppSelector(
    (state) => state.paymentTaskSliceReducer.householdPaymentTasks
  );
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCompletedExpanded, setIsCompletedExpanded] = useState(false);

  // Separate active and completed payment tasks based on payment shares
  const activePaymentTasks = paymentTasks.filter((task) => {
    // A payment task is active if it has any unpaid shares
    return (
      // TODO fix backend to have these capitalized
      task.paymentShares?.some((share) => share.status === "unpaid") ?? true
    );
  });

  const completedPaymentTasks = paymentTasks.filter((task) => {
    // A payment task is completed if all shares are paid
    return (
      task.paymentShares?.every((share) => share.status === "paid") ?? false
    );
  });

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleCompletedToggle = () => {
    setIsCompletedExpanded(!isCompletedExpanded);
  };

  const handleAddPayment = () => {
    router.push({
      pathname: "/task-pages/CreatePaymentTaskPage",
      params: {
        taskId: "new",
      },
    });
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
      <PaymentTaskCardListHeader
        isExpanded={isExpanded}
        onToggle={handleToggle}
        onAddPayment={handleAddPayment}
      />
      {isExpanded && (
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 4,
            paddingBottom: 16,
          }}
        >
          {/* Active Payment Tasks */}
          {activePaymentTasks.length > 0 && (
            <View style={{ gap: 8, marginBottom: 16 }}>
              {activePaymentTasks.map((task) => (
                <PaymentTaskCard key={task.id} task={task} />
              ))}
            </View>
          )}

          {/* Completed Payment Tasks Section */}
          {completedPaymentTasks.length > 0 && (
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
                  Completed ({completedPaymentTasks.length})
                </Text>
                {isCompletedExpanded ? (
                  <ChevronUpIcon size={16} color="#6B7280" />
                ) : (
                  <ChevronDownIcon size={16} color="#6B7280" />
                )}
              </TouchableOpacity>

              {/* Completed Payment Tasks List */}
              {isCompletedExpanded && (
                <View style={{ gap: 8 }}>
                  {completedPaymentTasks.map((task) => (
                    <PaymentTaskCard key={task.id} task={task} />
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Empty State */}
          {activePaymentTasks.length === 0 &&
            completedPaymentTasks.length === 0 && (
              <View style={{ paddingVertical: 24, alignItems: "center" }}>
                <Text style={{ color: "#9CA3AF", fontSize: 14 }}>
                  No payment tasks yet. Create your first payment!
                </Text>
              </View>
            )}
        </View>
      )}
    </View>
  );
};

export default PaymentTaskCardList;
