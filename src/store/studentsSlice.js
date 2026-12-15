import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const STORAGE_KEY = 'NEXUS_ATTENDANCE_RTK_V1';

const INITIAL_STUDENTS = [
  { id: 'STU-1001', name: 'Aarav Sharma', department: 'CSE', semester: 'Sem 5', section: 'A', email: 'aarav.sharma@nexus.edu' },
  { id: 'STU-1002', name: 'Diya Nair', department: 'CSE', semester: 'Sem 5', section: 'A', email: 'diya.nair@nexus.edu' },
  { id: 'STU-1003', name: 'Rohan Verma', department: 'CSE', semester: 'Sem 5', section: 'A', email: 'rohan.verma@nexus.edu' },
  { id: 'STU-1004', name: 'Ananya Sen', department: 'ECE', semester: 'Sem 5', section: 'B', email: 'ananya.sen@nexus.edu' },
  { id: 'STU-1005', name: 'Kabir Mehta', department: 'CSE', semester: 'Sem 5', section: 'A', email: 'kabir.mehta@nexus.edu' },
  { id: 'STU-1006', name: 'Meera Iyer', department: 'AI-DS', semester: 'Sem 3', section: 'A', email: 'meera.iyer@nexus.edu' },
  { id: 'STU-1007', name: 'Vikram Das', department: 'ECE', semester: 'Sem 5', section: 'B', email: 'vikram.das@nexus.edu' },
  { id: 'STU-1008', name: 'Sanya Kapoor', department: 'AI-DS', semester: 'Sem 3', section: 'A', email: 'sanya.kapoor@nexus.edu' },
];

const loadInitialStudents = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.students) && parsed.students.length > 0) return parsed.students;
    }
  } catch {}
  return INITIAL_STUDENTS;
};

// Async thunk simulating API fetch / sync
export const fetchStudentsAsync = createAsyncThunk(
  'students/fetchStudentsAsync',
  async (_, { getState }) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return getState().students.items;
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState: {
    items: loadInitialStudents(),
    status: 'idle',
    error: null,
  },
  reducers: {
    addStudent: (state, action) => {
      const exists = state.items.some(
        (s) => s.id.toLowerCase() === action.payload.id.trim().toLowerCase()
      );
      if (!exists) {
        state.items.unshift(action.payload);
      }
    },
    updateStudent: (state, action) => {
      const idx = state.items.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...action.payload };
      }
    },
    deleteStudent: (state, action) => {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
    resetDemoStudents: (state) => {
      state.items = INITIAL_STUDENTS;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentsAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudentsAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchStudentsAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addStudent, updateStudent, deleteStudent, resetDemoStudents } = studentsSlice.actions;
export default studentsSlice.reducer;
