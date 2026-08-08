import { createSlice } from "@reduxjs/toolkit";

import {
  getProfile,
  updateProfile,
  changePassword,
} from "./profileThunk";

const profileSlice = createSlice({
  name: "profile",

  initialState: {
    loading: false,
    profile: null,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getProfile.pending, (state) => {
        state.loading = true;
      })

      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })

      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })

      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        })

        .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        })

        .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        })

      
  },
});

export default profileSlice.reducer;