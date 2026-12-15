import { describe, it, expect } from 'vitest';
import studentsReducer, { addStudent, deleteStudent } from '../store/studentsSlice';
import attendanceReducer, { markAttendance } from '../store/attendanceSlice';

describe('Student Attendance Redux Toolkit Slices', () => {
  it('adds and deletes a student cleanly', () => {
    const initial = { items: [], status: 'idle', error: null };
    const added = studentsReducer(
      initial,
      addStudent({ id: 'STU-99', name: 'Test User', department: 'CSE', semester: 'Sem 5', section: 'A', email: 'test@edu.in' })
    );
    expect(added.items.length).toBe(1);
    const removed = studentsReducer(added, deleteStudent('STU-99'));
    expect(removed.items.length).toBe(0);
  });

  it('prevents duplicate attendance entries for the same student, subject, and date', () => {
    const initial = { records: [], saveStatus: 'idle', lastSavedAt: null };
    const first = attendanceReducer(
      initial,
      markAttendance({ studentId: 'STU-1', subject: 'OS', date: '2026-12-16', status: 'P' })
    );
    const updated = attendanceReducer(
      first,
      markAttendance({ studentId: 'STU-1', subject: 'OS', date: '2026-12-16', status: 'PL' })
    );
    expect(updated.records.length).toBe(1);
    expect(updated.records[0].status).toBe('PL');
  });
});
