import { createSlice } from "@reduxjs/toolkit";

import {
  loginUser,
  loadCurrentUser,
  registerUser,
} from "./authThunk";

const authSlice = createSlice({

  name: "auth",

  initialState: {

    loading: false,

    // Important
    initializing: true,

    user: null,

    token: localStorage.getItem("token"),

    isAuthenticated: false,

    error: null,
  },

  reducers: {

    logout(state) {

      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.initializing = false;
      state.error = null;

      localStorage.removeItem("token");
    },

    updateUser(state, action) {

      state.user = action.payload;

    },
  },

  extraReducers: (builder) => {

    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {

        state.loading = true;
        state.error = null;

      })

      .addCase(loginUser.fulfilled, (state, action) => {

        state.loading = false;
        state.initializing = false;

        state.user = action.payload.user;
        state.token = action.payload.token;

        state.isAuthenticated = true;

        state.error = null;

      })

      .addCase(loginUser.rejected, (state, action) => {

        state.loading = false;
        state.initializing = false;

        state.error = action.payload;

        state.user = null;
        state.token = null;

        state.isAuthenticated = false;

      })


      // CURRENT USER
      .addCase(loadCurrentUser.pending, (state) => {

        state.initializing = true;

      })

      .addCase(loadCurrentUser.fulfilled, (state, action) => {

        state.initializing = false;

        state.user = action.payload;

        state.isAuthenticated = true;

        state.error = null;

      })

      .addCase(loadCurrentUser.rejected, (state) => {

        state.initializing = false;

        state.user = null;

        state.token = null;

        state.isAuthenticated = false;

        state.error = "Session expired";

        localStorage.removeItem("token");

      })


      // REGISTER
      .addCase(registerUser.pending, (state) => {

        state.loading = true;
        state.error = null;

      })

      .addCase(registerUser.fulfilled, (state, action) => {

        state.loading = false;
        state.initializing = false;

        state.user = action.payload.user;
        state.token = action.payload.token;

        state.isAuthenticated = true;

        state.error = null;

      })

      .addCase(registerUser.rejected, (state, action) => {

        state.loading = false;
        state.initializing = false;

        state.error = action.payload;

      });

  },
});

export const {
  logout,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;