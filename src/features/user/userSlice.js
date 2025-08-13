import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  users: [
    {
      id: "EMP001",
      name: "Arpita Algeri",
      email: "arpita.a@ncg.com",
      role: "employee",
      department: "Engineering",
    },
    {
      id: "EMP002",
      name: "Harsh R",
      email: "harsh.r@ncg.com",
      role: "employee",
      department: "Marketing",
    },
    {
      id: "MGR001",
      name: "Pratik Y",
      email: "pratik.y@ncg.com",
      role: "manager",
      department: "Engineering",
    },
    {
      id: "ADMIN001",
      name: "Usha",
      email: "usha.adm@ncg.com",
      role: "admin",
      department: "HR",
    },
  ],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
    },
  },
});

export const { setCurrentUser, logout } = userSlice.actions;
export default userSlice.reducer;
