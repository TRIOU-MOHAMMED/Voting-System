import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  unreadCount: 0,
};

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setUnreadCount(state, action) {
      state.unreadCount = action.payload;
    },
    DecrementUnreadCount(state, action) {
      state.list = action.payload;
      state.unreadCount -= 1;
    },
  },
});

export const { setUnreadCount, DecrementUnreadCount } =
  notificationsSlice.actions;

export default notificationsSlice.reducer;
