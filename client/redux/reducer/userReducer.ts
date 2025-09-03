import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  token: string | null;
  email: string | null;
  userId: string | null;
}

const initialState: UserState = {
  token: localStorage.getItem("token") || null,
  email: localStorage.getItem("email") || null,
  userId: localStorage.getItem("userId") || null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{ token: string; email: string; userId: string }>
    ) => {
      state.token = action.payload.token;
      state.email = action.payload.email;
      state.userId = action.payload.userId;

      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("email", action.payload.email);
      localStorage.setItem("userId", action.payload.userId);
    },
    logoutUser: (state) => {
      state.token = null;
      state.email = null;
      state.userId = null;
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      localStorage.removeItem("userId");
    },
  },
});

export const { setUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
