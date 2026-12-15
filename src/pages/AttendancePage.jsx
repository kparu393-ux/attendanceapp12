import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckSquare, Save } from 'lucide-react';
import {
  SUBJECTS,
  markAttendance,
  saveAttendanceBatchAsync,
} from '../store/attendanceSlice';
import {
  setSelectedDate,
  setSelectedSubject,
  setSemester,
  setSection,
} from '../store/filtersSlice';
import { selectFilteredStudents, selectAllRecords, selectFilters } from '../store/selectors';

const STATUS_OPTIONS = [
  { code: 'P', label: 'Present (P)' },
  { code: 'A', label: 'Absent (A)' },
  { code: 'PL', label: 'Internship Placed (PL)' },
  { code: 'E', label: 'Official Engagement (E)' },
];

export default function AttendancePage() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const records = useSelector(selectAllRecords);
  const filters = useSelector(selectFilters);
  const saveStatus = useSelector((state) => state.attendance.saveStatus);
  const lastSavedAt = useSelector((state) => state.attendance.lastSavedAt);

  const getCurrentStatus = (studentId) => {
    const match = records.find(
      (r) =>
        r.studentId === studentId &&
        r.subject === filters.selectedSubject &&
        r.date === filters.selectedDate
    );
    return match ? match.status : '';
  };

  const handleMark = (studentId, status) => {
    dispatch(
      markAttendance({
        studentId,
        subject: filters.selectedSubject,
        date: filters.selectedDate,
        status,
      })
    );
  };

  const handleMarkAllPresent = () => {
    const batch = students.map((s) => ({
      studentId: s.id,
      subject: filters.selectedSubject,
      date: filters.selectedDate,
      status: 'P',
    }));
    dispatch(saveAttendanceBatchAsync(batch));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance Register // Live Dispatch</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Duplicate-safe composite key upsert: <code>(studentId + subject + date)</code>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {lastSavedAt && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--emerald)' }}>
              Synced at {lastSavedAt}
            </span>
          )}
          <button className="btn-cyber" onClick={handleMarkAllPresent}>
            <Save size={16} />
            {saveStatus === 'loading' ? 'Saving Batch...' : 'Mark Filtered Present (Batch Async)'}
          </button>
        </div>
      </div>

      {/* Class Selector Controls */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan)', marginBottom: 6 }}>
            SESSION DATE
          </label>
          <input
            type="date"
            className="input-neon"
            style={{ width: '100%' }}
            value={filters.selectedDate}
            onChange={(e) => dispatch(setSelectedDate(e.target.value))}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan)', marginBottom: 6 }}>
            SUBJECT
          </label>
          <select
            className="select-neon"
            style={{ width: '100%' }}
            value={filters.selectedSubject}
            onChange={(e) => dispatch(setSelectedSubject(e.target.value))}
          >
            {SUBJECTS.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan)', marginBottom: 6 }}>
            SEMESTER
          </label>
          <select
            className="select-neon"
            style={{ width: '100%' }}
            value={filters.semester}
            onChange={(e) => dispatch(setSemester(e.target.value))}
          >
            <option value="ALL">All Semesters</option>
            <option value="Sem 1">Sem 1</option>
            <option value="Sem 3">Sem 3</option>
            <option value="Sem 5">Sem 5</option>
            <option value="Sem 7">Sem 7</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan)', marginBottom: 6 }}>
            SECTION
          </label>
          <select
            className="select-neon"
            style={{ width: '100%' }}
            value={filters.section}
            onChange={(e) => dispatch(setSection(e.target.value))}
          >
            <option value="ALL">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>
      </div>

      {/* Attendance Marking Roster */}
      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--cyan)' }}>
          <CheckSquare size={18} />
          <strong>
            Registered Class Roster ({students.length} students) — {filters.selectedSubject} ({filters.selectedDate})
          </strong>
        </div>
        <table className="cyber-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Class</th>
              <th>Mark Status (P / A / PL / E)</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const current = getCurrentStatus(student.id);
              return (
                <tr key={student.id}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{student.id}</td>
                  <td style={{ fontWeight: 600 }}>{student.name}</td>
                  <td>{student.department} • {student.semester}-{student.section}</td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          className={`status-btn ${opt.code} ${current === opt.code ? 'active' : ''}`}
                          onClick={() => handleMark(student.id, opt.code)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
