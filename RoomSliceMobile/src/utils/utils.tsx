// import React from "react";
// import { StyleSheet, View, Text } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
import { PaymentShareResponse, Roomate } from "../../types/types";

// export const PurpleGradient = ({ children }: { children: React.ReactNode }) => {
//   return (
//     <LinearGradient
//       colors={["#8E2DE2", "#4A00E0"]} // two shades of purple
//       style={styles.gradient}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 1 }}
//     >
//       {children}
//     </LinearGradient>
//   );
// };

// const styles = StyleSheet.create({
//   gradient: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   text: {
//     color: "#fff",
//     fontSize: 22,
//     fontWeight: "bold",
//   },
// });
import {
  BoltIcon,
  CreditCardIcon,
  PlusIcon,
  ShoppingCartIcon,
  ClockIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
} from "react-native-heroicons/outline";

import { TouchableOpacity } from "react-native";
import { Task, PaymentTask } from "../../types/types";

export const getCategoryStyle = (category: string) => {
  switch (category.toLowerCase()) {
    case "utilities":
      return {
        backgroundColor: "#F59E0B", // Amber/Orange for utilities
        color: "white",
        icon: BoltIcon,
      };
    case "groceries":
      return {
        backgroundColor: "#10B981", // Emerald/Green for groceries
        color: "white",
        icon: ShoppingCartIcon,
      };
    case "rent":
      return {
        backgroundColor: "#3B82F6", // Blue for rent
        color: "white",
        icon: CreditCardIcon,
      };
    default:
      return {
        backgroundColor: "#6B7280", // Gray for others
        color: "white",
        icon: CreditCardIcon,
      };
  }
};

export const sanitizeAmountInput = (amount: string) => {
  // Clean the amount input
  const cleanedAmount = amount.replace(/[^0-9.]/g, "");

  // Ensure only one decimal point
  const parts = cleanedAmount.split(".");
  if (parts.length > 2) {
    return cleanedAmount;
  }
  // Limit decimal places to 2
  if (parts[1] && parts[1].length > 2) {
    return cleanedAmount;
  }
  // Prevent multiple leading zeros
  if (parts[0].length > 1 && parts[0][0] === "0") {
    return cleanedAmount;
  }
  return cleanedAmount;
};

export const formatCurrency = (amount: number) => {
  return `$ ${amount.toFixed(2)}`;
};

// Enhanced currency formatting utilities
export const CurrencyUtils = {
  /**
   * Format a number as currency with proper decimal places
   * @param amount - The amount to format (in dollars)
   * @returns Formatted currency string (e.g., "$123.45")
   */
  formatDollars: (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  },

  /**
   * Format cents as currency (converts cents to dollars)
   * @param cents - The amount in cents
   * @returns Formatted currency string (e.g., "$123.45")
   */
  formatCents: (cents: number): string => {
    const dollars = cents / 100;
    return CurrencyUtils.formatDollars(dollars);
  },

  /**
   * Parse a currency string to a number
   * @param currencyString - Currency string (e.g., "$123.45" or "123.45")
   * @returns Number value or 0 if invalid
   */
  parseCurrency: (currencyString: string): number => {
    const cleaned = currencyString.replace(/[$,]/g, "");
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  },

  /**
   * Convert dollars to cents
   * @param dollars - Amount in dollars
   * @returns Amount in cents
   */
  dollarsToCents: (dollars: number): number => {
    return Math.round(dollars * 100);
  },

  /**
   * Convert cents to dollars
   * @param cents - Amount in cents
   * @returns Amount in dollars
   */
  centsToDollars: (cents: number): number => {
    return cents / 100;
  },

  /**
   * Format amount for display in cards/components
   * @param amount - Amount (can be in dollars or cents)
   * @param isCents - Whether the amount is in cents (default: false)
   * @returns Formatted currency string
   */
  formatForDisplay: (amount: number): string => {
    const dollars = CurrencyUtils.centsToDollars(amount);
    return CurrencyUtils.formatDollars(dollars);
  },

  /**
   * Validate if a string is a valid currency amount
   * @param value - String to validate
   * @returns True if valid currency format
   */
  isValidCurrency: (value: string): boolean => {
    const currencyRegex = /^\$?(\d{1,3}(,\d{3})*|\d+)(\.\d{2})?$/;
    return currencyRegex.test(value);
  },
};

// Helper function for frequency badge styling
export const getFrequencyColor = (frequency: string) => {
  switch (frequency.toLowerCase()) {
    case "daily":
      return {
        backgroundColor: "#3B82F6", // Blue for daily tasks
        color: "white",
      };
    case "weekly":
      return {
        backgroundColor: "#F59E0B", // Amber for weekly tasks
        color: "white",
      };
    default:
      return {
        backgroundColor: "#6B7280", // Gray for others
        color: "white",
      };
  }
};

// Helper function for priority border colors
export const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high":
      return "#EF4444"; // Red
    case "medium":
      return "#F59E0B"; // Orange
    case "normal":
      return "#F59E0B"; // Orange
    case "low":
      return "#10B981"; // Green
    default:
      return "#6B7280"; // Gray
  }
};

export const Button = ({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <PlusIcon size={16} color="#000080" />
    </TouchableOpacity>
  );
};

// Date parsing utilities
export const DateUtils = {
  /**
   * Parse an ISO 8601 date string to JavaScript Date object
   * Handles formats like:
   * - "2025-10-02T21:53:15.902686Z"
   * - "2025-10-02T21:53:15.902686+00:00"
   * - "2025-10-02T21:53:15Z"
   * - "2025-10-02T21:53:15"
   *
   * @param dateString The ISO date string to parse
   * @returns Date object or null if parsing fails
   */
  parseIsoDate: (dateString: string | null | undefined): Date | null => {
    if (!dateString || dateString.trim() === "") {
      return null;
    }

    try {
      // JavaScript's Date constructor can handle ISO 8601 strings
      const date = new Date(dateString);

      // Check if the date is valid
      if (isNaN(date.getTime())) {
        return null;
      }

      return date;
    } catch (error) {
      console.warn("Failed to parse date:", dateString, error);
      return null;
    }
  },

  /**
   * Parse an ISO 8601 date string with a default value
   *
   * @param dateString The ISO date string to parse
   * @param defaultDate The default date to return if parsing fails
   * @returns Date object or the default value
   */
  parseIsoDateWithDefault: (
    dateString: string | null | undefined,
    defaultDate: Date = new Date()
  ): Date => {
    return DateUtils.parseIsoDate(dateString) || defaultDate;
  },

  /**
   * Format a Date object to ISO 8601 string
   *
   * @param date The Date object to format
   * @returns ISO 8601 formatted string
   */
  formatToIsoString: (date: Date): string => {
    return date.toISOString();
  },

  /**
   * Check if a date string is a valid ISO 8601 format
   *
   * @param dateString The date string to validate
   * @returns true if valid, false otherwise
   */
  isValidIsoDate: (dateString: string | null | undefined): boolean => {
    return DateUtils.parseIsoDate(dateString) !== null;
  },

  /**
   * Format a Date object to a human-readable string
   *
   * @param date The Date object to format
   * @param options Intl.DateTimeFormatOptions for formatting
   * @returns Formatted date string
   */
  formatDate: (
    date: Date,
    options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  ): string => {
    return new Intl.DateTimeFormat("en-US", options).format(date);
  },

  /**
   * Get relative time string (e.g., "2 hours ago", "in 3 days")
   *
   * @param date The Date object
   * @returns Relative time string
   */
  getRelativeTime: (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((date.getTime() - now.getTime()) / 1000);

    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

    if (Math.abs(diffInSeconds) < 60) {
      return rtf.format(diffInSeconds, "second");
    } else if (Math.abs(diffInSeconds) < 3600) {
      return rtf.format(Math.floor(diffInSeconds / 60), "minute");
    } else if (Math.abs(diffInSeconds) < 86400) {
      return rtf.format(Math.floor(diffInSeconds / 3600), "hour");
    } else {
      return rtf.format(Math.floor(diffInSeconds / 86400), "day");
    }
  },

  /**
   * Parse multiple date strings and return the first valid one
   *
   * @param dateStrings Array of date strings to try parsing
   * @returns First valid Date or null if none are valid
   */
  parseFirstValidDate: (
    ...dateStrings: (string | null | undefined)[]
  ): Date | null => {
    for (const dateString of dateStrings) {
      const parsed = DateUtils.parseIsoDate(dateString);
      if (parsed !== null) {
        return parsed;
      }
    }
    return null;
  },
};

// Payment Share utilities
export const PaymentShareUtils = {
  /**
   * Process payment shares to determine who owes what
   * @param paymentShares Array of payment share responses
   * @param roomates Array of roommates to match user IDs
   * @returns Object with owed and paid arrays
   */
  processPaymentShares: (
    paymentShares: PaymentShareResponse[],
    roomates: Roomate[]
  ) => {
    const owed: { roomate: Roomate; amount: number; status: string }[] = [];
    const paid: { roomate: Roomate; amount: number; paidAt?: string }[] = [];

    paymentShares.forEach((share) => {
      const roomate = roomates.find((r) => r.id === share.userId);
      if (roomate) {
        const amount = CurrencyUtils.centsToDollars(share.amountCents);

        if (share.status === "paid") {
          paid.push({
            roomate,
            amount,
            paidAt: share.paidAt,
          });
        } else {
          owed.push({
            roomate,
            amount,
            status: share.status,
          });
        }
      }
    });

    return { owed, paid };
  },

  /**
   * Get total amount owed for a payment task
   * @param paymentShares Array of payment share responses
   * @returns Total amount owed in dollars
   */
  getTotalOwed: (paymentShares: PaymentShareResponse[]): number => {
    return paymentShares
      .filter((share) => share.status !== "paid")
      .reduce(
        (total, share) =>
          total + CurrencyUtils.centsToDollars(share.amountCents),
        0
      );
  },

  /**
   * Get total amount paid for a payment task
   * @param paymentShares Array of payment share responses
   * @returns Total amount paid in dollars
   */
  getTotalPaid: (paymentShares: PaymentShareResponse[]): number => {
    return paymentShares
      .filter((share) => share.status === "paid")
      .reduce(
        (total, share) =>
          total + CurrencyUtils.centsToDollars(share.amountCents),
        0
      );
  },

  /**
   * Get payment status summary
   * @param paymentShares Array of payment share responses
   * @returns Object with counts and percentages
   */
  getPaymentStatus: (paymentShares: PaymentShareResponse[]) => {
    const total = paymentShares.length;
    const paid = paymentShares.filter(
      (share) => share.status === "paid"
    ).length;
    const unpaid = total - paid;

    return {
      total,
      paid,
      unpaid,
      paidPercentage: total > 0 ? Math.round((paid / total) * 100) : 0,
      unpaidPercentage: total > 0 ? Math.round((unpaid / total) * 100) : 0,
    };
  },
};

// Roommate utilities
export const RoommateUtils = {
  /**
   * Find roommate by ID from Redux state
   * @param roomates Array of roommates from Redux
   * @param userId User ID to find
   * @returns Roommate object or null
   */
  findRoommateById: (roomates: Roomate[], userId: string): Roomate | null => {
    return roomates.find((roomate) => roomate.id === userId) || null;
  },

  /**
   * Find roommate name by ID from Redux state
   * @param roomates Array of roommates from Redux
   * @param userId User ID to find
   * @returns Roommate name or "Unknown"
   */
  findRoommateNameById: (roomates: Roomate[], userId: string): string => {
    const roomate = RoommateUtils.findRoommateById(roomates, userId);
    return roomate?.name || "Unknown";
  },

  /**
   * Get all roommate names from an array of user IDs
   * @param roomates Array of roommates from Redux
   * @param userIds Array of user IDs
   * @returns Array of roommate names
   */
  getRoommateNamesByIds: (roomates: Roomate[], userIds: string[]): string[] => {
    return userIds
      .map((userId) => RoommateUtils.findRoommateNameById(roomates, userId))
      .filter((name) => name !== "Unknown");
  },

  /**
   * Check if a user is a roommate (not the current user)
   * @param roomates Array of roommates from Redux
   * @param currentUserId Current user's ID
   * @param userId User ID to check
   * @returns True if the user is a roommate
   */
  isRoommate: (
    roomates: Roomate[],
    currentUserId: string,
    userId: string
  ): boolean => {
    return roomates.some(
      (roomate) => roomate.id === userId && roomate.id !== currentUserId
    );
  },

  /**
   * Get roommates who owe money (excluding the payer)
   * @param roomates Array of roommates from Redux
   * @param paymentShares Array of payment shares
   * @param paidByUserId User ID who paid for the task
   * @returns Array of roommates who owe money
   */
  getRoommatesWhoOwe: (
    roomates: Roomate[],
    paymentShares: PaymentShareResponse[],
    paidByUserId: string
  ): Roomate[] => {
    return roomates.filter((roomate) =>
      paymentShares.some(
        (share) => share.userId === roomate.id && share.userId !== paidByUserId
      )
    );
  },

  /**
   * Process payment shares with roommate names
   * @param roomates Array of roommates from Redux
   * @param paymentShares Array of payment shares
   * @param paidByUserId User ID who paid for the task
   * @returns Object with owed and paid arrays with roommate info
   */
  processPaymentSharesWithRoommates: (
    roomates: Roomate[],
    paymentShares: PaymentShareResponse[],
    paidByUserId: string
  ) => {
    const owed: { roomate: Roomate; amount: number; status: string }[] = [];
    const paid: { roomate: Roomate; amount: number; paidAt?: string }[] = [];

    paymentShares
      .filter((share) => share.userId !== paidByUserId) // Exclude the payer
      .forEach((share) => {
        const roomate = RoommateUtils.findRoommateById(roomates, share.userId);
        if (roomate) {
          const amount = CurrencyUtils.centsToDollars(share.amountCents);

          if (share.status === "paid") {
            paid.push({
              roomate,
              amount,
              paidAt: share.paidAt,
            });
          } else {
            owed.push({
              roomate,
              amount,
              status: share.status,
            });
          }
        }
      });

    return { owed, paid };
  },
};

// Tasks page utilities
export const getTaskCounts = (
  tasks: Task[],
  paymentTasks: PaymentTask[],
  userId: string
) => {
  // Filter tasks to only include those assigned to or created by the user
  const userTasks = tasks.filter(
    (task) =>
      task.createdBy === userId ||
      task.assignees?.some((assignee) => assignee.assignee === userId)
  );

  const userPaymentTasks = paymentTasks.filter((task) =>
    task.paymentShares?.some((share) => share.userId === userId)
  );

  const activeTasks = userTasks.filter((task) => task.status === "OPEN");
  const activePaymentTasks = userPaymentTasks.filter((task) =>
    task.paymentShares?.some(
      (share) => share.status === "UNPAID" && share.userId === userId
    )
  );
  const completedTasks = userTasks.filter(
    (task) => task.status === "COMPLETED"
  );
  const completedPaymentTasks = userPaymentTasks.filter((task) =>
    task.paymentShares?.every(
      (share) => share.status === "PAID" && share.userId === userId
    )
  );

  return {
    active: activeTasks.length + activePaymentTasks.length,
    payments: activePaymentTasks.length,
    done: completedTasks.length + completedPaymentTasks.length,
    total: userTasks.length + userPaymentTasks.length,
  };
};

export const getUserTasks = (tasks: Task[], userId: string) => {
  return tasks.filter(
    (task) =>
      task.createdBy === userId ||
      task.assignees?.some((assignee) => assignee.assignee === userId)
  );
};

export const getUserPaymentTasks = (
  paymentTasks: PaymentTask[],
  userId: string
) => {
  return paymentTasks.filter((task) =>
    task.paymentShares?.some((share) => share.userId === userId)
  );
};

export const filterTasks = (tasks: Task[], searchTerm: string) => {
  if (!searchTerm.trim()) return tasks;

  const term = searchTerm.toLowerCase();
  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(term) ||
      task.description?.toLowerCase().includes(term) ||
      task.category?.toLowerCase().includes(term)
  );
};

export const filterPaymentTasks = (
  paymentTasks: PaymentTask[],
  searchTerm: string
) => {
  if (!searchTerm.trim()) return paymentTasks;

  const term = searchTerm.toLowerCase();
  return paymentTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(term) ||
      task.description?.toLowerCase().includes(term) ||
      task.category?.toLowerCase().includes(term)
  );
};

export const getTaskCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "active":
      return ClockIcon;
    case "payments":
      return CurrencyDollarIcon;
    case "completed":
      return CheckCircleIcon;
    default:
      return ClockIcon;
  }
};

export const getTaskCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case "active":
      return "#8B5CF6"; // Purple
    case "payments":
      return "#10B981"; // Green
    case "completed":
      return "#10B981"; // Green
    default:
      return "#8B5CF6";
  }
};
