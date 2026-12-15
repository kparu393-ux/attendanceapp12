import { configureStore } from '@reduxjs/toolkit';
import studentsReducer from './studentsSlice';
import attendanceReducer from './attendanceSlice';
import filtersReducer from './filtersSlice';
import uiReducer, { logAction } from './uiSlice';

const STORAGE_KEY = 'NEXUS_ATTENDANCE_RTK_V1';

// Custom Redux Middleware to log actions & monitor application behavior
const actionMonitorMiddleware = (storeAPI) => (next) => (action) => {
  const result = next(action);
  if (action.type !== 'ui/logAction') {
    const timestamp = new Date().toLocaleTimeString();
    storeAPI.dispatch(
      logAction({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: action.type,
        timestamp,
        payloadSummary: action.payload ? JSON.stringify(action.payload).slice(0, 72) : 'void',
      })
    );
  }
  // Persist state to localStorage across refreshes
  try {
    const state = storeAPI.getState();
    const persisted = {
      students: state.students.items,
      attendance: state.attendance.records,
      threshold: state.filters.threshold,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch (err) {
    console.warn('Persistence skipped:', err);
  }
  return result;
};

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(actionMonitorMiddleware),
});
