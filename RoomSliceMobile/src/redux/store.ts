import { configureStore } from "@reduxjs/toolkit";
import taskSliceReducer from "./taskSlice/taskSlice";
import paymentTaskSliceReducer from "./paymentTaskSlice/paymentTaskSlice";
import userSliceReducer from "./userSlice/userSlice";

export const store = configureStore({
  reducer: {
    taskSliceReducer,
    paymentTaskSliceReducer,
    userSliceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
