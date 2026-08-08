import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getProfileAPI,
  updateProfileAPI,
  changePasswordAPI,
} from "./profileAPI";

export const getProfile = createAsyncThunk(
  "profile/getProfile",
  async (_, thunkAPI) => {
    try {
      const response = await getProfileAPI();
      return response.data.user;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Unable to load profile"
      );
    }
  }
);

export const updateProfile = createAsyncThunk(
  "profile/updateProfile",
  async (formData, thunkAPI) => {
    try {
      const response =
        await updateProfileAPI(formData);

      return response.data.user;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Profile update failed"
      );
    }
  }
);

export const changePassword = createAsyncThunk(
  "profile/changePassword",

  async (data, thunkAPI) => {

    try {

      const response =
        await changePasswordAPI(data);

      return response.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Password change failed"
      );

    }

  }
);