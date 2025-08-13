import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunks
export const fetchLeaves = createAsyncThunk(
  "leave/fetchLeaves",
  async (_, { rejectWithValue }) => {
    try {
      // Mock data for now - replace with actual API call
      const mockLeaves = [
        {
          id: 1,
          employeeId: "EMP001",
          employeeName: "Arpita Algeri",
          leaveType: "Sick Leave",
          startDate: "2025-01-15",
          endDate: "2025-01-17",
          reason: "Not feeling well",
          status: "pending",
          appliedDate: "2025-01-10",
          managerComment: "",
        },
        {
          id: 2,
          employeeId: "EMP002",
          employeeName: "Harsh R",
          leaveType: "Casual Leave",
          startDate: "2025-02-01",
          endDate: "2025-02-05",
          reason: "Family vacation",
          status: "approved",
          appliedDate: "2025-01-20",
          managerComment: "Approved - Enjoy your vacation!",
        },
      ];
      return mockLeaves;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch leaves");
    }
  }
);

export const applyLeave = createAsyncThunk(
  "leave/applyLeave",
  async (leaveData, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API call
      const newLeave = {
        id: Date.now(),
        ...leaveData,
        status: "pending",
        appliedDate: new Date().toISOString().split("T")[0],
        managerComment: "",
      };
      return newLeave;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to apply leave");
    }
  }
);

export const updateLeaveStatus = createAsyncThunk(
  "leave/updateLeaveStatus",
  async ({ leaveId, status, comment }, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API call
      return { leaveId, status, comment };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to update leave status"
      );
    }
  }
);

const initialState = {
  leaves: [],
  userLeaves: [],
  loading: false,
  error: null,
  currentUser: null,
};

const leaveSlice = createSlice({
  name: "leave",
  initialState,
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
      state.userLeaves = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch leaves
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false;
        state.leaves = action.payload;
        state.userLeaves = action.payload.filter(
          (leave) => leave.employeeId === state.currentUser?.id
        );
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Apply leave
      .addCase(applyLeave.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyLeave.fulfilled, (state, action) => {
        state.loading = false;
        state.leaves.push(action.payload);
        if (action.payload.employeeId === state.currentUser?.id) {
          state.userLeaves.push(action.payload);
        }
      })
      .addCase(applyLeave.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update leave status
      .addCase(updateLeaveStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLeaveStatus.fulfilled, (state, action) => {
        state.loading = false;
        const { leaveId, status, comment } = action.payload;
        const leaveIndex = state.leaves.findIndex(
          (leave) => leave.id === leaveId
        );
        if (leaveIndex !== -1) {
          state.leaves[leaveIndex].status = status;
          state.leaves[leaveIndex].managerComment = comment;
        }
        const userLeaveIndex = state.userLeaves.findIndex(
          (leave) => leave.id === leaveId
        );
        if (userLeaveIndex !== -1) {
          state.userLeaves[userLeaveIndex].status = status;
          state.userLeaves[userLeaveIndex].managerComment = comment;
        }
      })
      .addCase(updateLeaveStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentUser, logout, clearError } = leaveSlice.actions;
export default leaveSlice.reducer;
