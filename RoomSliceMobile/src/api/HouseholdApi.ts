const API_BASE_URL = "http://localhost:8005";
// const API_BASE_URL = "http://192.168.1.77:8005";

export interface CreateHouseholdRequest {
  name: string;
  householdCode: string; // 6-digit code
  createdBy: string; // User ID
}

export interface JoinHouseholdRequest {
  householdCode: string; // 6-digit code
  userId: string;
}

export interface HouseholdResponse {
  id: string;
  name: string;
  householdCode: string;
  createdAt: string;
}

/**
 * Create a new household
 */
export const createHousehold = async (
  request: CreateHouseholdRequest,
  token: string
): Promise<HouseholdResponse> => {
  console.log("[HouseholdApi] Creating household:", request);

  const response = await fetch(`${API_BASE_URL}/api/households/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("[HouseholdApi] Create household failed:", errorData);
    throw new Error(errorData.message || "Failed to create household");
  }

  const data = await response.json();
  console.log("[HouseholdApi] Create household success:", data);
  return data;
};

/**
 * Join an existing household by code
 */
export const joinHousehold = async (
  request: JoinHouseholdRequest,
  token: string
): Promise<HouseholdResponse> => {
  console.log("[HouseholdApi] Joining household:", request);

  const response = await fetch(`${API_BASE_URL}/api/households/join-by-code`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("[HouseholdApi] Join household failed:", errorData);
    throw new Error(errorData.message || "Failed to join household");
  }

  const data = await response.json();
  console.log("[HouseholdApi] Join household success:", data);
  return data;
};

/**
 * Get household members by ID
 */
export const getHousehold = async (householdId: string, token: string) => {
  console.log("[HouseholdApi] Getting household members:", householdId);

  const response = await fetch(
    `${API_BASE_URL}/api/households/${householdId}/members`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    console.error("[HouseholdApi] Get household members failed:", errorData);
    throw new Error(errorData.message || "Failed to get household members");
  }

  const data = await response.json();
  console.log("[HouseholdApi] Get household members success:", data);
  return data;
};

/**
 * Leave a household
 */
export const leaveHousehold = async (
  householdId: string,
  userId: string,
  token: string
): Promise<void> => {
  console.log("[HouseholdApi] Leaving household:", { householdId, userId });

  const response = await fetch(
    `${API_BASE_URL}/api/households/${householdId}/leave`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ userId }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    console.error("[HouseholdApi] Leave household failed:", errorData);
    throw new Error(errorData.message || "Failed to leave household");
  }

  console.log("[HouseholdApi] Leave household success");
};
