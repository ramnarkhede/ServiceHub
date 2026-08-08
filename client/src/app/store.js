import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import serviceReducer from "../features/services/serviceSlice";
import bookingReducer from "../features/booking/bookingSlice";
import profileReducer from "../features/profile/profileSlice";
import providerReducer from "../features/provider/providerSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    services: serviceReducer,
    booking: bookingReducer,
    profile: profileReducer,
    provider: providerReducer,
  },
});

export default store;