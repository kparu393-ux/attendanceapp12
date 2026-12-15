import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const STORAGE_KEY = 'NEXUS_ATTENDANCE_RTK_V1';

export const SUBJECTS = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Machine Learning',
  'Computer Networks',
  'Database Systems',
];

const TODAY = new Date().toISOString().slice(0, 10);
const YESTERDAY = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
const TWO_DAYS_AGO = new Date(Date.now() - 172800000).toISOString().slice(0, 10);

const INITIAL_RECORDS = [
  { id: `STU-1001__Data Structures & Algorithms__${TWO_DAYS_AGO}`, studentId: 'STU-1001', subject: 'Data Structures & Algorithms', date: TWO_DAYS_AGO, status: 'P' },
  { id: `STU-1001__Operating Systems__${YESTERDAY}`, studentId: 'STU-1001', subject: 'Operating Systems', date: YESTERDAY, status: 'P' },
  { id: `STU-1001__Data Structures & Algorithms__${TODAY}`, studentId: 'STU-1001', subject: 'Data Structures & Algorithms', date: TODAY, status: 'PL' },

  { id: `STU-1002__Data Structures & Algorithms__${TWO_DAYS_AGO}`, studentId: 'STU-1002', subject: 'Data Structures & Algorithms', date: TWO_DAYS_AGO, status: 'P' },
  { id: `STU-1002__Operating Systems__${YESTERDAY}`, studentId: 'STU-1002', subject: 'Operating Systems', date: YESTERDAY, status: 'E' },
  { id: `STU-1002__Data Structures & Algorithms__${TODAY}`, studentId: 'STU-1002', subject: 'Data Structures & Algorithms', date: TODAY, status: 'P' },

  { id: `STU-1003__Data Structures & Algorithms__${TWO_DAYS_AGO}`, studentId: 'STU-1003', subject: 'Data Structures & Algorithms', date: TWO_DAYS_AGO, status: 'A' },
  { id: `STU-1003__Operating Systems__${YESTERDAY}`, studentId: 'STU-1003', subject: 'Operating Systems', date: YESTERDAY, status: 'A' },
  { id: `STU-1003__Data Structures & Algorithms__${TODAY}`, studentId: 'STU-1003', subject: 'Data Structures & Algorithms', date: TODAY, status: 'A' },

  { id: `STU-1004__Computer Networks__${YESTERDAY}`, studentId: 'STU-1004', subject: 'Computer Networks', date: YESTERDAY, status: 'P' },
  { id: `STU-1004__Computer Networks__${TODAY}`, studentId: 'STU-1004', subject: 'Computer Networks', date: TODAY, status: 'P' },

  { id: `STU-1005__Data Structures & Algorithms__${TWO_DAYS_AGO}`, studentId: 'STU-1005', subject: 'Data Structures & Algorithms', date: TWO_DAYS_AGO, status: 'P' },
  { id: `STU-1005__Operating Systems__${YESTERDAY}`, studentId: 'STU-1005', subject: 'Operating Systems', date: YESTERDAY, status: 'A' },
  { id: `STU-1005__Data Structures & Algorithms__${TODAY}`, studentId: 'STU-1005', subject: 'Data Structures & Algorithms', date: TODAY, status: 'A' },

  { id: `STU-1006__Machine Learning__${YESTERDAY}`, studentId: 'STU-1006', subject: 'Machine Learning', date: YESTERDAY, status: 'P' },
  { id: `STU-1006__Machine Learning__${TODAY}`, studentId: 'STU-1006', subject: 'Machine Learning', date: TODAY, status: 'P' },

  { id: `STU-1007__Computer Networks__${YESTERDAY}`, studentId: 'STU-1007', subject: 'Computer Networks', date: YESTERDAY, status: 'A' },
  { id: `STU-1007__Computer Networks__${TODAY}`, studentId: 'STU-1007', subject: 'Computer Networks', date: TODAY, status: 'A' },

  { id: `STU-1008__Machine Learning__${YESTERDAY}`, studentId: 'STU-1008', subject: 'Machine Learning', date: YESTERDAY, status: 'PL' },
  { id: `STU-1008__Machine Learning__${TODAY}`, studentId: 'STU-1008', subject: 'Machine Learning', date: TODAY, status: 'P' },
];

const loadInitialAttendance = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.attendance) && parsed.attendance.length > 0) return parsed.attendance;
    }
  } catch {}
  return INITIAL_RECORDS;
};

export const saveAttendanceBatchAsync = createAsyncThunk(
  'attendance/saveBatchAsync',
  async (entries) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return entries;
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: {
    records: loadInitialAttendance(),
    saveStatus: 'idle',
    lastSavedAt: null,
  },
  reducers: {
    // Prevents duplicate attendance entries for (studentId + subject + date) by upserting
    markAttendance: (state, action) => {
      const { studentId, subject, date, status } = action.payload;
      const compositeKey = `${studentId}__${subject}__${date}`;
      const existingIndex = state.records.findIndex(
        (r) =>
          r.id === compositeKey ||
          (r.studentId === studentId && r.subject === subject && r.date === date)
      );
      if (existingIndex !== -1) {
        state.records[existingIndex].status = status;
      } else {
        state.records.push({
          id: compositeKey,
          studentId,
          subject,
          date,
          status,
        });
      }
    },
    deleteAttendanceByStudent: (state, action) => {
      state.records = state.records.filter((r) => r.studentId !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveAttendanceBatchAsync.pending, (state) => {
        state.saveStatus = 'loading';
      })
      .addCase(saveAttendanceBatchAsync.fulfilled, (state, action) => {
        state.saveStatus = 'succeeded';
        state.lastSavedAt = new Date().toLocaleTimeString();
        action.payload.forEach(({ studentId, subject, date, status }) => {
          const compositeKey = `${studentId}__${subject}__${date}`;
          const idx = state.records.findIndex((r) => r.id === compositeKey);
          if (idx !== -1) {
            state.records[idx].status = status;
          } else {
            state.records.push({ id: compositeKey, studentId, subject, date, status });
          }
        });
      })
      .addCase(saveAttendanceBatchAsync.rejected, (state) => {
        state.saveStatus = 'failed';
      });
  },
});

export const { markAttendance, deleteAttendanceByStudent } = attendanceSlice.actions;
export default attendanceSlice.reducer;
