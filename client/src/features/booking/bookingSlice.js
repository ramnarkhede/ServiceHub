import { createSlice } from "@reduxjs/toolkit";
import { bookService } from "./bookingThunk";

const bookingSlice = createSlice({
  name: "booking",

  initialState: {
    loading: false,
    booking: null,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(bookService.pending, (state) => {
        state.loading = true;
      })

      .addCase(bookService.fulfilled, (state, action) => {
        state.loading = false;
        state.booking = action.payload;
      })

      .addCase(bookService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default bookingSlice.reducer;