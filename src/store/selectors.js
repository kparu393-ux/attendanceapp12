import { createSelector } from '@reduxjs/toolkit';

export const selectAllStudents = (state) => state.students.items;
export const selectAllRecords = (state) => state.attendance.records;
export const selectFilters = (state) => state.filters;

// Counts P (Present), PL (Internship Placed), and E (Official Engagement) as attended credits
export const isCreditedPresent = (status) => ['P', 'PL', 'E'].includes(status);

export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) => {
    const q = filters.searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQuery =
        !q || s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
      const matchesDept = filters.department === 'ALL' || s.department === filters.department;
      const matchesSem = filters.semester === 'ALL' || s.semester === filters.semester;
      const matchesSec = filters.section === 'ALL' || s.section === filters.section;
      return matchesQuery && matchesDept && matchesSem && matchesSec;
    });
  }
);

export const selectStudentStats = createSelector(
  [selectAllStudents, selectAllRecords],
  (students, records) => {
    return students.map((student) => {
      const studentRecords = records.filter((r) => r.studentId === student.id);
      const total = studentRecords.length;
      const presentCount = studentRecords.filter((r) => r.status === 'P').length;
      const absentCount = studentRecords.filter((r) => r.status === 'A').length;
      const placementCount = studentRecords.filter((r) => r.status === 'PL').length;
      const officialCount = studentRecords.filter((r) => r.status === 'E').length;
      const credited = presentCount + placementCount + officialCount;
      const percentage = total > 0 ? Math.round((credited / total) * 100) : 100;

      return {
        ...student,
        total,
        presentCount,
        absentCount,
        placementCount,
        officialCount,
        credited,
        percentage,
      };
    });
  }
);

export const selectAtRiskStudents = createSelector(
  [selectStudentStats, selectFilters],
  (stats, filters) => stats.filter((s) => s.percentage < filters.threshold)
);

export const selectGlobalSummary = createSelector(
  [selectAllStudents, selectAllRecords, selectAtRiskStudents],
  (students, records, atRisk) => {
    const totalStudents = students.length;
    const present = records.filter((r) => r.status === 'P').length;
    const absent = records.filter((r) => r.status === 'A').length;
    const placed = records.filter((r) => r.status === 'PL').length;
    const official = records.filter((r) => r.status === 'E').length;
    const totalEntries = records.length;
    const overallRate =
      totalEntries > 0 ? Math.round(((present + placed + official) / totalEntries) * 100) : 0;

    return {
      totalStudents,
      present,
      absent,
      placed,
      official,
      totalEntries,
      overallRate,
      atRiskCount: atRisk.length,
    };
  }
);

export const selectSubjectSummaries = createSelector(
  [selectAllRecords],
  (records) => {
    const map = {};
    records.forEach((r) => {
      if (!map[r.subject]) {
        map[r.subject] = { subject: r.subject, total: 0, credited: 0, absent: 0 };
      }
      map[r.subject].total += 1;
      if (isCreditedPresent(r.status)) map[r.subject].credited += 1;
      else map[r.subject].absent += 1;
    });
    return Object.values(map).map((item) => ({
      ...item,
      percentage: item.total > 0 ? Math.round((item.credited / item.total) * 100) : 0,
    }));
  }
);
