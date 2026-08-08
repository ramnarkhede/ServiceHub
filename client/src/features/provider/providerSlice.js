import { createSlice } from "@reduxjs/toolkit";

import {
  registerProvider
} from "./providerThunk";

const initialState = {
  provider: null,
  loading: false,
  error: null,
  success: false,
};

const providerSlice = createSlice({

  name: "provider",

  initialState,

  reducers: {

    clearProviderError: (state) => {
      state.error = null;
    },

    clearProviderSuccess: (state) => {
      state.success = false;
    },

    clearProvider: (state) => {
      state.provider = null;
      state.success = false;
      state.error = null;
    },

  },

  extraReducers: (builder) => {

    builder

      .addCase(registerProvider.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(registerProvider.fulfilled, (state, action) => {

        state.loading = false;

        state.provider =
          action.payload.provider ||
          action.payload.user;

        state.success = true;

        state.error = null;

      })

      .addCase(registerProvider.rejected, (state, action) => {

        state.loading = false;

        state.error = action.payload;

        state.success = false;

      });

  },

});

export const {
  clearProviderError,
  clearProviderSuccess,
  clearProvider,
} = providerSlice.actions;

export default providerSlice.reducer;