import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI } from "./authAPI";
import { getCurrentUserAPI } from "./authAPI";
import { registerAPI } from "./authAPI";
export const loginUser = createAsyncThunk(
  "auth/login",

  async (credentials, thunkAPI) => {
    try {
      const response =
        await loginAPI(credentials);

      localStorage.setItem(
        "token",
        response.data.token
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);



export const loadCurrentUser = createAsyncThunk(
  "auth/loadCurrentUser",
  async (_, thunkAPI) => {
    try {
      const response = await getCurrentUserAPI();
      return response.data.user;
    } catch (error) {
      localStorage.removeItem("token");

      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Session expired"
      );
    }
  }
);


export const registerUser = createAsyncThunk(
  "auth/register",

  async (userData, thunkAPI) => {
    try {
      const response = await registerAPI(userData);

      localStorage.setItem(
        "token",
        response.data.token
      );

      return response.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Registration failed"
      );

    }
  }
);