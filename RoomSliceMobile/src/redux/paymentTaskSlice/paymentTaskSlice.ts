import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PaymentTask } from "../../../types/types";

type PaymentTaskState = {
  ownedPaymentTasks: PaymentTask[]; // Payment tasks that are owned by the user
  householdPaymentTasks: PaymentTask[]; // All payment tasks that are assigned to the user's household
};

const initialState: PaymentTaskState = {
  ownedPaymentTasks: [], // Payment tasks that are owned by the user
  householdPaymentTasks: [], // All payment tasks that are assigned to the user's household
};

const paymentTaskSlice = createSlice({
  name: "paymentTasks",
  initialState,
  reducers: {
    createPaymentTask: (state, action: PayloadAction<PaymentTask>) => {
      state.ownedPaymentTasks.push(action.payload);
      state.householdPaymentTasks.push(action.payload);
    },
    updatePaymentTask: (state, action: PayloadAction<PaymentTask>) => {
      state.ownedPaymentTasks = state.ownedPaymentTasks.map((paymentTask) =>
        paymentTask.id === action.payload.id ? action.payload : paymentTask
      );
      state.householdPaymentTasks = state.householdPaymentTasks.map(
        (paymentTask) =>
          paymentTask.id === action.payload.id ? action.payload : paymentTask
      );
    },
    deletePaymentTask: (state, action: PayloadAction<string>) => {
      state.ownedPaymentTasks = state.ownedPaymentTasks.filter(
        (paymentTask) => paymentTask.id !== action.payload
      );
      state.householdPaymentTasks = state.householdPaymentTasks.filter(
        (paymentTask) => paymentTask.id !== action.payload
      );
    },
    setOwnedPaymentTasks: (state, action: PayloadAction<PaymentTask[]>) => {
      state.ownedPaymentTasks = action.payload;
    },
    setHouseholdPaymentTasks: (state, action: PayloadAction<PaymentTask[]>) => {
      state.householdPaymentTasks = action.payload;
    },
  },
});

export const {
  createPaymentTask,
  updatePaymentTask,
  deletePaymentTask,
  setOwnedPaymentTasks,
  setHouseholdPaymentTasks,
} = paymentTaskSlice.actions;

export default paymentTaskSlice.reducer;
