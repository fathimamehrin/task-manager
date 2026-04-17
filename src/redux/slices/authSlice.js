import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../../services/firebase";

// SIGNUP
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ email, password }) => {
    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCred.user;
  }
);

// LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }) => {
    const userCred = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCred.user;
  }
);

// LOGOUT
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async () => {
    await signOut(auth);
  }
);

// LISTEN TO AUTH STATE (IMPORTANT)
export const listenAuthState = () => (dispatch) => {
  onAuthStateChanged(auth, (user) => {
    dispatch(setUser(user));
  });
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true,
  },

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(signupUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;