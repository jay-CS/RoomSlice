import {
  CreatePaymentTaskRequest,
  PaymentShareResponse,
  PaymentTask,
  PaymentTaskResponse,
} from "../../types/types";

const API_BASE_URL = "http://localhost:8005/api";
// const API_BASE_URL = "http://192.168.1.77:8005/api";

// Create a new payment task
export const createPaymentTask = async (
  paymentTask: CreatePaymentTaskRequest,
  userId: string,
  accessToken: string
): Promise<PaymentTaskResponse> => {
  const response = await fetch(`${API_BASE_URL}/payment-tasks/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      "X-User-Id": userId,
    },
    body: JSON.stringify(paymentTask),
  });

  if (!response.ok) {
    throw new Error(`Failed to create payment task: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
};

// Get all payment tasks for a household
export const getPaymentTasksByHousehold = async (
  householdId: string,
  accessToken: string
): Promise<PaymentTask[]> => {
  const response = await fetch(
    `${API_BASE_URL}/payment-tasks/household/${householdId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to get household payment tasks: ${response.statusText}`
    );
  }

  const data = await response.json();
  return data;
};

export const createPaymentIntent = async (
  taskId: string,
  userId: string,
  accessToken: string
) => {
  const response = await fetch(`${API_BASE_URL}/payments/create-intent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ taskId, userId }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create payment intent: ${response.statusText}`);
  }

  return await response.json();
};

export const confirmPayment = async (
  taskId: string,
  paymentShareId: string,
  stripePaymentIntentId: string,
  accessToken: string
) => {
  const response = await fetch(`${API_BASE_URL}/payments/confirm`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ taskId, paymentShareId, stripePaymentIntentId }),
  });

  if (!response.ok) {
    throw new Error(`Failed to confirm payment: ${response.statusText}`);
  }

  return await response.json();
};

// Mark a payment share as paid
export const markPaymentShareAsPaid = async (
  paymentShareId: string,
  accessToken: string
): Promise<PaymentShareResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/payment-tasks/mark-paid/${paymentShareId}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to mark payment share as paid: ${response.statusText}`
    );
  }

  const data = await response.json();
  return data;
};
