import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activePage: 'dashboard', // 'dashboard' | 'students' | 'attendance' | 'analytics' | 'reports'
    actionLogs: [],
  },
  reducers: {
    setActivePage: (state, action) => {
      state.activePage = action.payload;
    },
    logAction: (state, action) => {
      state.actionLogs = [action.payload, ...state.actionLogs].slice(0, 25);
    },
    clearLogs: (state) => {
      state.actionLogs = [];
    },
  },
});

export const { setActivePage, logAction, clearLogs } = uiSlice.actions;
export default uiSlice.reducer;
