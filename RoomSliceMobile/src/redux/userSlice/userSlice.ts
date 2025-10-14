import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Roomate, User, Household } from "../../../types/types";
import { clearRefreshToken } from "../../utils/tokens";

type UserState = {
  id: string;
  user: User;
  roomates: Roomate[];
  household: Household;
  accessToken: string;
};

const initialState: UserState = {
  id: "",
  user: {
    name: "",
    email: "",
    image: "",
  },
  household: {
    id: "",
    name: "",
    createdAt: "",
  },
  roomates: [],
  accessToken: "",
};

// Async thunk for logout that clears refresh token
export const logoutUser = createAsyncThunk("user/logout", async () => {
  await clearRefreshToken();
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{
        id: string;
        user: User;
        household: Household;
        accessToken?: string;
      }>
    ) => {
      state.id = action.payload.id;
      state.user = action.payload.user;
      state.household = action.payload.household;
      if (action.payload.accessToken) {
        state.accessToken = action.payload.accessToken;
      }
    },
    setRoomates: (state, action: PayloadAction<Roomate[]>) => {
      state.roomates = action.payload.filter(
        (roomate) => roomate.id !== state.id
      );
    },
    logout: (state) => {
      state.id = "";
      state.user = {
        name: "",
        email: "",
        image: "",
      };
      state.household = {
        id: "",
        name: "",
        createdAt: "",
      };
      state.roomates = [];
      state.accessToken = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.id = "";
      state.user = {
        name: "",
        email: "",
        image: "",
      };
      state.household = {
        id: "",
        name: "",
        createdAt: "",
      };
      state.roomates = [];
      state.accessToken = "";
    });
  },
});

export const { setUser, setRoomates, logout } = userSlice.actions;

export default userSlice.reducer;
