import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Solo guardamos el token. El usuario se pide a "/me"
type AuthState = {
  token: string | null;
};

const initialState: AuthState = {
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn: (state, action: PayloadAction<string>) => ({ ...state, token: action.payload }),
    loggedOut: (state) => ({ ...state, token: null }),
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;
