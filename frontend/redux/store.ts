import { configureStore } from "@reduxjs/toolkit";
import meetingReducer from "@/redux/slices/meetingSlice";
import authReducer from "@/redux/slices/authSlice";

export const store = configureStore({
  reducer: {
    meetings: meetingReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;