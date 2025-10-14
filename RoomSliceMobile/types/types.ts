import { PAYMENT_CATEGORIES } from "../src/utils/constants";

import { TASK_PRIORITY } from "../src/utils/constants";
import { TASK_STATUS } from "../src/utils/constants";

export type User = {
  name: string;
  email: string;
  image: string;
};

export type Roomate = {
  id: string;
  name: string;
  image: string;
  online?: boolean;
};

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: keyof typeof TASK_STATUS;
  assignees: AssigneeInfo[];
  dueAt: string;
  priority: keyof typeof TASK_PRIORITY;
  category: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  completed: boolean;
};

export type PaymentTask = {
  id: string;
  title: string;
  totalAmountCents: number;
  paidBy: string;
  category: (typeof PAYMENT_CATEGORIES)[keyof typeof PAYMENT_CATEGORIES];
  //split and paid should really be populated from paymentShares
  paymentShares?: PaymentShareResponse[];
  splitAmong?: Roomate[];
  paidAmong?: Roomate[];
  description?: string;
  dueAt: string; // Changed from DateType to string for Redux serialization
};

export type CreateUserRequest = {
  name: string;
  email: string;
  image?: string;
  phone: string;
  password: string;
};

export type Household = {
  id: string;
  name: string;
  householdCode?: string;
  createdAt: string;
};

export type CreateTaskRequest = {
  title: string;
  description?: string;
  status: keyof typeof TASK_STATUS;
  dueAt: string;
  priority: keyof typeof TASK_PRIORITY;
  category?: string;
  householdId: string;
  createdBy: string;
  assignedTo?: string[];
};

export type UpdateTaskRequest = {
  title: string;
  description?: string;
  status: keyof typeof TASK_STATUS;
  dueAt: string;
  priority: keyof typeof TASK_PRIORITY;
  category: string;
  assignedTo?: string[];
};

export type TaskResponse = {
  id: string;
  title: string;
  description?: string;
  status: keyof typeof TASK_STATUS;
  dueAt: string;
  priority: keyof typeof TASK_PRIORITY;
  category: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  assignees: AssigneeInfo[];
  completed?: boolean;
};

export type AssigneeInfo = {
  assignee: string; // The assignee user ID
  assignedAt: string;
  completed: boolean;
  completedAt?: string;
  lastNotifiedAt?: string;
};

export type CreatePaymentTaskRequest = {
  householdId: string;
  title: string;
  description?: string;
  totalAmountCents: number;
  category: string;
  paidBy: string;
  dueAt: string;
  shares?: PaymentShareRequest[];
};

export type PaymentShareRequest = {
  userId: string;
  amountCents: number;
};

export type UpdatePaymentTaskRequest = {
  title: string;
  description?: string;
  totalAmountCents: number;
  category: string;
  dueAt: string;
};

export type PaymentTaskResponse = {
  id: string;
  householdId: string;
  title: string;
  description?: string;
  totalAmountCents: number;
  category: string;
  paidBy: string;
  dueAt: string;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
};

export type PaymentShareResponse = {
  id: string;
  paymentTaskId: string;
  userId: string;
  amountCents: number;
  status: string;
  paidAt?: string;
};
