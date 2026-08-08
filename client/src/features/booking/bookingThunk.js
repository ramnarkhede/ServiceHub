import { createAsyncThunk } from "@reduxjs/toolkit";
import { createBooking } from "./bookingAPI";

export const bookService = createAsyncThunk(
  "booking/create",
  async (bookingData, thunkAPI) => {
    try {
      const response = await createBooking(bookingData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Booking failed"
      );
    }
  }
);