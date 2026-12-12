import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SignedInUser } from "@/features/auth/schemas/authSchemas";

export type SessionStatus = "unknown" | "authenticated" | "anonymous";

export type AuthState = {
  status: SessionStatus;
  user: SignedInUser | null;
};

const initialState: AuthState = { status: "unknown", user: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sessionEstablished(state, action: PayloadAction<SignedInUser>) {
      state.status = "authenticated";
      state.user = action.payload;
    },
    sessionCleared(state) {
      state.status = "anonymous";
      state.user = null;
    },
  },
});

export const { sessionEstablished, sessionCleared } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectSessionStatus = (state: { auth: AuthState }) => state.auth.status;
export const selectSignedInUser = (state: { auth: AuthState }) => state.auth.user;
