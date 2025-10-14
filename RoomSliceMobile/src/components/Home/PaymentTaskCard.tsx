import React from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { Text } from "react-native";
import {
  PaymentShareResponse,
  PaymentTask,
  Roomate,
} from "../../../types/types";
import {
  ArrowRightIcon,
  CalendarIcon,
  CreditCardIcon,
  PencilSquareIcon,
  UserIcon,
} from "react-native-heroicons/outline";
import {
  getCategoryStyle,
  DateUtils,
  CurrencyUtils,
  PaymentShareUtils,
  RoommateUtils,
} from "../../utils/utils";
import { router } from "expo-router";
import { useAppSelector } from "../../redux/hooks";
import BaseCard from "../common/BaseCard";
import Badge from "../common/Badge";

const PaymentTaskCardHeader = ({
  title,
  amount,
  taskId,
  canEdit,
}: {
  title: string;
  amount: number;
  taskId: string;
  canEdit: boolean;
}) => {
  return (
    <View
      style={{
        display: "flex",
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
          gap: 8,
        }}
      >
        <CreditCardIcon size={12} color="orange" />
        <Text>{title}</Text>
      </View>
      {/* Amount */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Badge
          text={CurrencyUtils.formatForDisplay(amount)}
          variant="success"
          size="small"
          style={{ backgroundColor: "#e3fbe3" }}
          textStyle={{ color: "#148f14", fontWeight: "bold" }}
        />
        {canEdit && (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/task-pages/UpdatePaymentTaskPage",
                params: {
                  taskId: taskId,
                },
              })
            }
          >
            <PencilSquareIcon size={20} color="gray" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const PaymentTaskCardBody = ({
  paidBy,
  paymentShares,
  roomates,
  currentUserId,
  currentUserName,
  paymentStatus,
}: {
  paidBy: string;
  paymentShares?: PaymentShareResponse[];
  roomates: Roomate[];
  currentUserId: string;
  currentUserName: string;
  paymentStatus: {
    total: number;
    paid: number;
    unpaid: number;
    paidPercentage: number;
    unpaidPercentage: number;
  };
}) => {
  // Create a combined lookup including current user
  const allMembers = [
    ...roomates,
    ...(roomates.some((r) => r.id === currentUserId)
      ? []
      : [{ id: currentUserId, name: currentUserName }]),
  ];

  return (
    <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <UserIcon size={12} color="#6B7280" />
        <Text style={{ color: "#6B7280" }}>Paid by: {paidBy}</Text>
      </View>

      {/* Split Among - Following Design */}
      {paymentShares && paymentShares.length > 0 && (
        <View
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 8,
            padding: 8,
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "#6B7280" }}>
            Split{" "}
            {CurrencyUtils.formatForDisplay(
              CurrencyUtils.centsToDollars(paymentShares[0]?.amountCents || 0)
            )}{" "}
            each among:{" "}
          </Text>
          {paymentShares.map((share, index) => {
            // Use combined member lookup
            const member = allMembers.find((m) => m.id === share.userId);
            const name = member?.name || "Unknown";

            return name !== "Unknown" ? (
              <Text
                key={index}
                style={{ fontSize: 12, fontWeight: "bold", color: "#374151" }}
              >
                {name}
                {index < paymentShares.length - 1 ? ", " : ""}
              </Text>
            ) : null;
          })}
        </View>
      )}

      {/* Payment Status Summary */}
      {paymentStatus.total > 0 && (
        <View
          style={{
            backgroundColor:
              paymentStatus.paidPercentage === 100 ? "#DCFCE7" : "#FEF3C7",
            borderRadius: 6,
            padding: 6,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text
            style={{
              fontSize: 11,
              color:
                paymentStatus.paidPercentage === 100 ? "#059669" : "#D97706",
              fontWeight: "500",
            }}
          >
            {paymentStatus.paidPercentage === 100
              ? "✅ Fully Paid"
              : `⏳ ${paymentStatus.paidPercentage}% paid (${paymentStatus.paid}/${paymentStatus.total})`}
          </Text>
        </View>
      )}
    </View>
  );
};

const PaymentTaskCardFooter = ({
  dueDate,
  taskId,
  paymentShares,
  currentUserId,
  paymentStatus,
}: {
  dueDate: string;
  taskId: string;
  paymentShares?: PaymentShareResponse[];
  currentUserId: string;
  paymentStatus: {
    total: number;
    paid: number;
    unpaid: number;
    paidPercentage: number;
    unpaidPercentage: number;
  };
}) => {
  const parsedDate = DateUtils.parseIsoDate(dueDate);
  const formattedDate = parsedDate
    ? DateUtils.formatDate(parsedDate, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No due date";

  const hasCurrentUserShare = !!paymentShares?.find(
    (share) => share.userId === currentUserId
  ); // User is assigned to this payment
  const hasCurrentUserPaid =
    paymentShares?.find((share) => share.userId === currentUserId)?.status ===
    "paid";

  const isFullyPaid = paymentStatus.paidPercentage === 100;

  // Determine if Pay button should be shown and if it should be disabled
  const shouldShowPayButton = hasCurrentUserShare; // Only show if user is assigned
  const isPayButtonDisabled = isFullyPaid || hasCurrentUserPaid;

  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <CalendarIcon size={12} color="#6B7280" />
        <Text style={{ color: "#6B7280" }}>Due: {formattedDate}</Text>
      </View>
      {shouldShowPayButton && (
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/task-pages/PaymentTaskPage",
              params: {
                taskId: taskId,
              },
            })
          }
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            backgroundColor: isPayButtonDisabled ? "#9CA3AF" : "#4F46E5", // Grey if disabled, purple if enabled
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 6,
          }}
          disabled={isPayButtonDisabled}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "500",
              opacity: isPayButtonDisabled ? 0.7 : 1.0,
            }}
          >
            {hasCurrentUserPaid ? "Paid" : isFullyPaid ? "Fully Paid" : "Pay"}
          </Text>
          {!isPayButtonDisabled && <ArrowRightIcon size={14} color="white" />}
        </TouchableOpacity>
      )}
    </View>
  );
};

const PaymentTaskCard = ({ task }: { task: PaymentTask }) => {
  const categoryStyle = getCategoryStyle(task.category);
  const { roomates, user, id } = useAppSelector(
    (state) => state.userSliceReducer
  );

  // Check if the current user is the one who paid (owns the task)
  const isCurrentUserPaid = task.paidBy === id;
  const canEdit = isCurrentUserPaid; // Only the owner can edit

  const paidBy = isCurrentUserPaid
    ? user.name
    : RoommateUtils.findRoommateNameById(roomates, task.paidBy);

  const paymentStatus = task.paymentShares
    ? PaymentShareUtils.getPaymentStatus(
        task.paymentShares.filter((share) => share.userId !== id)
      )
    : { total: 0, paid: 0, unpaid: 0, paidPercentage: 0, unpaidPercentage: 0 };

  return (
    <BaseCard
      variant="default"
      padding="medium"
      borderRadius="small"
      borderLeftColor={categoryStyle.backgroundColor}
      borderLeftWidth={4}
      style={styles.card}
    >
      <PaymentTaskCardHeader
        title={task.title}
        amount={task.totalAmountCents}
        taskId={task.id}
        canEdit={canEdit}
      />
      <PaymentTaskCardBody
        paidBy={paidBy}
        paymentShares={task.paymentShares}
        roomates={roomates}
        currentUserId={id}
        currentUserName={user.name}
        paymentStatus={paymentStatus}
      />
      <PaymentTaskCardFooter
        dueDate={task.dueAt}
        taskId={task.id}
        paymentShares={task.paymentShares}
        currentUserId={id}
        paymentStatus={paymentStatus}
      />
    </BaseCard>
  );
};

const styles = StyleSheet.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
});

export default PaymentTaskCard;
