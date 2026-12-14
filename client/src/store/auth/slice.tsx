import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { UserDetails } from "./type";

type AuthState = {
  userDetails: UserDetails | null;
  token: string | null;
  isLoggedIn: boolean;
};

const initialState: AuthState = {
  userDetails: null,
  token: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ user: UserDetails; token: string }>
    ) => {
      state.userDetails = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = true;
    },
    logout: () => initialState,
  },
});

export const { actions: authActions, reducer: authReducer } = authSlice;
export default authSlice;