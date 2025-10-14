import { CreateUserRequest, TaskResponse } from "../../types/types";

const API_BASE_URL = "http://localhost:8005";
// const API_BASE_URL = "http://192.168.1.77:8005";

// Updated to use new auth/register endpoint
export const createUser = async (user: CreateUserRequest) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: user.name,
      email: user.email,
      image: user.image || null,
      phone: user.phone,
      password: user.password,
    }),
  });
  const data = await response.json();
  return data;
};

// Updated to use new auth/forgot-password endpoint
export const forgotPassword = async (email: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
    }),
  });
  const data = await response.json();
  return data;
};

// Updated login - now returns user and household info directly
export const loginUser = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: email, // Auth controller expects 'username' field
      password: password,
    }),
  });
  const data = await response.json();
  return data;
};

// Google sign in endpoint using ID token
export const googleLogin = async (idToken: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idToken: idToken,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Google login error:", error);
    throw error;
  }
};

// Refresh token endpoint
export const refreshToken = async (refreshToken: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${refreshToken}`,
    },
  });
  const data = await response.json();
  return data;
};

// Get all tasks for a user
export const getUserTasks = async (
  userId: string,
  accessToken: string
): Promise<TaskResponse[]> => {
  const response = await fetch(`${API_BASE_URL}/api/users/${userId}/tasks`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const data = await response.json();
  return data;
};
