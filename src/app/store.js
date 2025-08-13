import { configureStore } from "@reduxjs/toolkit";
import leaveReducer from "../features/leave/leaveSlice";
import userReducer from "../features/user/userSlice";

export const store = configureStore({
  reducer: {
    leave: leaveReducer,
    user: userReducer,
  },
});
