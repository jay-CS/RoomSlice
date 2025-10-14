import React, { useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import TaskCardList from "./TaskCardList";
import PaymentTaskCardList from "./PaymentTaskCardList";
import RoomateList from "./RoomateList";
import { getHouseholdTasks } from "../../api/TaskApi";
import { getUserTasks } from "../../api/UserApi";
import { getHousehold } from "../../api/HouseholdApi";
import { getPaymentTasksByHousehold } from "../../api/PaymentTaskApi";
import { setRoomates } from "../../redux/userSlice/userSlice";
import {
  setUserTasks,
  setHouseholdTasks,
} from "../../redux/taskSlice/taskSlice";
import { setHouseholdPaymentTasks } from "../../redux/paymentTaskSlice/paymentTaskSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";

const HomePageHeader = () => {
  const { roomates, household, id, accessToken } = useAppSelector(
    (state) => state.userSliceReducer
  );

  const dispatch = useAppDispatch();

  // Fetch roomates, user tasks, and household tasks
  useEffect(() => {
    if (!household?.id || !id) {
      return;
    }

    const fetchRoomates = async () => {
      try {
        const response = await getHousehold(household.id, accessToken);
        dispatch(setRoomates(response));
      } catch (error) {
        console.error("Error fetching roomates", error);
      }
    };
    fetchRoomates();
  }, [id, household?.id]);

  useEffect(() => {
    if (!household?.id || !id) {
      return;
    }

    const fetchUserTasks = async () => {
      try {
        const response = await getUserTasks(id, accessToken);

        if (Array.isArray(response)) {
          dispatch(
            setUserTasks(
              response.map((task) => ({
                ...task,
                assignedTo: [], // Will be populated from assignees
                completed: false,
              }))
            )
          );
        } else {
          dispatch(setUserTasks([]));
        }
      } catch (error) {
        console.error("Error fetching user tasks", error);
        dispatch(setUserTasks([]));
      }
    };
    const fetchHouseholdTasks = async () => {
      try {
        const response = await getHouseholdTasks(household.id, accessToken);
        if (response) {
          dispatch(
            setHouseholdTasks(
              response.map((task: any) => ({
                ...task,
                frequency: "DAILY",
                priority: task.priority || "LOW",
                dueDate: task.dueAt,
                // assignees is already in the correct format from backend
              }))
            )
          );
        } else {
          dispatch(setHouseholdTasks([]));
        }
      } catch (error) {
        console.error("Error fetching household tasks", error);
        dispatch(setHouseholdTasks([]));
      }
    };

    const fetchHouseholdPaymentTasks = async () => {
      try {
        const response = await getPaymentTasksByHousehold(
          household.id,
          accessToken
        );

        if (response) {
          dispatch(setHouseholdPaymentTasks(response));
        } else {
          dispatch(setHouseholdPaymentTasks([]));
        }
      } catch (error) {
        console.error("Error fetching household payment tasks", error);
        dispatch(setHouseholdPaymentTasks([]));
      }
    };

    fetchHouseholdTasks();
    fetchUserTasks();
    fetchHouseholdPaymentTasks();
  }, [household?.id, id]);

  return (
    <View
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        marginBottom: 16,
        padding: 20,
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
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Gradient Icon */}
        <LinearGradient
          colors={["#7c3aed", "#d946ef"]}
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24">
            <Path
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              fill="none"
              stroke="white"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </LinearGradient>

        {/* Text Content */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: 4,
            }}
          >
            {household?.name || "Sunny Side Apartment"}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#6B7280",
            }}
          >
            {roomates.length} roommates
          </Text>
        </View>
      </View>
    </View>
  );
};

const HomePage = () => {
  const { user, id, household } = useAppSelector(
    (state) => state.userSliceReducer
  );

  // Show loading state if user data is not available
  if (!user || !id || !household?.id) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <ScrollView
        style={{
          flex: 1,
        }}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 64,
          paddingLeft: 16,
          paddingRight: 16,
          gap: 16, // Increased gap for better spacing
        }}
        showsVerticalScrollIndicator={false}
        bounces={false}
        alwaysBounceVertical={false}
        overScrollMode="never"
      >
        <HomePageHeader />
        <RoomateList />

        <TaskCardList />
        <PaymentTaskCardList />
      </ScrollView>
    </View>
  );
};

export default HomePage;
