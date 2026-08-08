import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  registerProviderAPI,
} from "./providerAPI";


export const registerProvider = createAsyncThunk(

  "provider/register",

  async (providerData, thunkAPI) => {

    try {

      const response =
        await registerProviderAPI(
          providerData
        );

      const data = response.data;


      // Save JWT
      localStorage.setItem(
        "token",
        data.token
      );


      return {

        user: data.user,

        token: data.token,

        provider: data.user,

      };

    } catch (error) {

      return thunkAPI.rejectWithValue(

        error.response?.data?.message ||
        "Provider registration failed"

      );

    }

  }

);