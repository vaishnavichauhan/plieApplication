import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    usersStore: userReducer,
  },
  // Redux Toolkit automatically sets up the Thunk middleware under the hood
});