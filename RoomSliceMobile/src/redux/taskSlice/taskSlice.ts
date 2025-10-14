import { Task } from "../../../types/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TASKS_MOCK } from "../../utils/constants";

// Grab task mocks

type TaskState = {
  ownedTasks: Task[];
  assignedTasks: Task[];
  householdTasks: Task[];
};

const initialState: TaskState = {
  ownedTasks: TASKS_MOCK, // Tasks that are owned by the user
  assignedTasks: [], // Tasks assigned to the user
  householdTasks: [], // All tasks that are assigned to the user's household
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    createTask: (state, action: PayloadAction<Task>) => {
      state.ownedTasks.push(action.payload);
      // Add to household tasks (this will trigger a re-render of the household tasks list)
      state.householdTasks.push(action.payload);
    },
    setUserTasks: (state, action: PayloadAction<Task[]>) => {
      state.ownedTasks = action.payload;
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      // Update in owned tasks
      state.ownedTasks = state.ownedTasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
      // Update in household tasks
      state.householdTasks = state.householdTasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
      // Update in assigned tasks
      state.assignedTasks = state.assignedTasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.ownedTasks = state.ownedTasks.filter(
        (task) => task.id !== action.payload
      );
    },
    setHouseholdTasks: (state, action: PayloadAction<Task[]>) => {
      state.householdTasks = action.payload;
    },

    // TODO: Refactor to not have duplicate code
    completeTask: (state, action: PayloadAction<string>) => {
      const taskId = action.payload;
      // Update in owned tasks
      state.ownedTasks = state.ownedTasks.map((task) =>
        task.id === taskId ? { ...task, status: "COMPLETED" as const } : task
      );
      // Update in household tasks
      state.householdTasks = state.householdTasks.map((task) =>
        task.id === taskId ? { ...task, status: "COMPLETED" as const } : task
      );
      // Update in assigned tasks
      state.assignedTasks = state.assignedTasks.map((task) =>
        task.id === taskId ? { ...task, status: "COMPLETED" as const } : task
      );
    },
  },
});

export const {
  createTask,
  updateTask,
  deleteTask,
  setUserTasks,
  setHouseholdTasks,
  completeTask,
} = taskSlice.actions;

export default taskSlice.reducer;
