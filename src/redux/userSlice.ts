import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '../api/AxiosClients';

// 1. Create the async thunk middleware for the Axios API call
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('events-listing');
      return response.data; // This becomes the action.payload
    } catch (error) {
      // Pass the server error message to the reducer
      return rejectWithValue(error.response?.data || 'Network Error');
    }
  }
);

// 2. Create the slice containing states and lifecycle reducers
const userSlice = createSlice({
  name: 'users',
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {}, // Use this for standard synchronous actions if needed
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;
