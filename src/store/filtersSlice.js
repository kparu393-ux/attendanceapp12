import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    searchQuery: '',
    department: 'ALL',
    semester: 'ALL',
    section: 'ALL',
    selectedDate: new Date().toISOString().slice(0, 10),
    selectedSubject: 'Data Structures & Algorithms',
    threshold: 45,
    reportType: 'daily', // 'daily' | 'monthly'
    reportStudentId: 'ALL',
    reportSubject: 'ALL',
    reportSemester: 'ALL',
    dateFrom: new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10),
    dateTo: new Date().toISOString().slice(0, 10),
  },
  reducers: {
    setSearchQuery: (state, action) => { state.searchQuery = action.payload; },
    setDepartment: (state, action) => { state.department = action.payload; },
    setSemester: (state, action) => { state.semester = action.payload; },
    setSection: (state, action) => { state.section = action.payload; },
    setSelectedDate: (state, action) => { state.selectedDate = action.payload; },
    setSelectedSubject: (state, action) => { state.selectedSubject = action.payload; },
    setThreshold: (state, action) => { state.threshold = Number(action.payload); },
    setReportFilters: (state, action) => {
      Object.assign(state, action.payload);
    },
  },
});

export const {
  setSearchQuery,
  setDepartment,
  setSemester,
  setSection,
  setSelectedDate,
  setSelectedSubject,
  setThreshold,
  setReportFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
