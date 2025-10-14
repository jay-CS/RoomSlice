import {
  CreateTaskRequest,
  TaskResponse,
  UpdateTaskRequest,
} from "../../types/types";

const API_BASE_URL = "http://localhost:8005/api/tasks";
// const API_BASE_URL = "http://192.168.1.77:8005/api/tasks";

// Create a new task
export const createTask = async (
  task: CreateTaskRequest,
  accessToken: string
): Promise<TaskResponse> => {
  const response = await fetch(`${API_BASE_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error(`Failed to create task: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
};

// Get all tasks for a household
export const getHouseholdTasks = async (
  householdId: string,
  accessToken: string
): Promise<TaskResponse[]> => {
  const response = await fetch(`${API_BASE_URL}/household/${householdId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const data = await response.json();
  return data;
};

// Update a task
export const updateTask = async (
  taskId: string,
  task: UpdateTaskRequest,
  accessToken: string
): Promise<TaskResponse> => {
  const response = await fetch(`${API_BASE_URL}/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error(`Failed to update task: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
};

// Delete a task
export const deleteTask = async (
  taskId: string,
  accessToken: string
): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/${taskId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete task: ${response.statusText}`);
  }
};

// Complete a task
export const completeTask = async (taskId: string, accessToken: string) => {
  const response = await fetch(`${API_BASE_URL}/${taskId}/complete`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to complete task: ${response.statusText}`);
  }

  return await response.json();
};
