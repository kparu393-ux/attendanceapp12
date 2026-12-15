import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Sliders, AlertOctagon } from 'lucide-react';
import {
  selectStudentStats,
  selectAtRiskStudents,
  selectSubjectSummaries,
  selectAllRecords,
} from '../store/selectors';
import { setThreshold } from '../store/filtersSlice';

export default function AnalyticsPage() {
  const dispatch = useDispatch();
  const studentStats = useSelector(selectStudentStats);
  const atRisk = useSelector(selectAtRiskStudents);
  const subjectSummaries = useSelector(selectSubjectSummaries);
  const records = useSelector(selectAllRecords);
  const threshold = useSelector((state) => state.filters.threshold);

  // Group summary by date
  const dateMap = records.reduce((acc, r) => {
    if (!acc[r.date]) acc[r.date] = { date: r.date, total: 0, present: 0, absent: 0 };
    acc[r.date].total += 1;
    if (['P', 'PL', 'E'].includes(r.status)) acc[r.date].present += 1;
    else acc[r.date].absent += 1;
    return acc;
  }, {});
  const dateSummaries = Object.values(dateMap).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Threshold & Multi-Axis Analytics</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Configurable low-attendance detection & breakdown by Subject, Student, and Date
          </p>
        </div>
      </div>

      {/* Configurable Threshold Control */}
      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Sliders size={20} color="#00f5d4" />
            <div>
              <strong>Minimum Attendance Threshold: <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>{threshold}%</span></strong>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Drag slider to dynamically recompute memoized at-risk student flags
              </p>
            </div>
          </div>
          <input
            type="range"
            min="20"
            max="95"
            step="5"
            value={threshold}
            onChange={(e) => dispatch(setThreshold(e.target.value))}
            style={{ width: 260, accentColor: '#00f5d4' }}
          />
        </div>
      </div>

      {/* At-Risk Students Banner */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', borderColor: 'rgba(244, 63, 94, 0.35)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#fb7185', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
          <AlertOctagon size={19} /> Flagged Students Below {threshold}% ({atRisk.length})
        </h3>
        <div className="grid-4">
          {atRisk.map((s) => (
            <div key={s.id} style={{ padding: '0.9rem', borderRadius: 12, background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#fda4af' }}>{s.id} • {s.department}</div>
              <div style={{ fontWeight: 700, margin: '0.25rem 0' }}>{s.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: '#fb7185' }}>{s.percentage}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Student Percentages */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
          Summary by Student (Individual Percentages)
        </h3>
        <table className="cyber-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Present (P)</th>
              <th>Absent (A)</th>
              <th>Placed (PL)</th>
              <th>Official (E)</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {studentStats.map((s) => (
              <tr key={s.id}>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{s.id}</td>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td>{s.presentCount}</td>
                <td>{s.absentCount}</td>
                <td>{s.placementCount}</td>
                <td>{s.officialCount}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: s.percentage < threshold ? '#fb7185' : '#34d399' }}>
                  {s.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary by Subject & Date */}
      <div className="grid-2">
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>Summary by Subject</h3>
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Credited</th>
                <th>Total</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {subjectSummaries.map((sub) => (
                <tr key={sub.subject}>
                  <td>{sub.subject}</td>
                  <td>{sub.credited}</td>
                  <td>{sub.total}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>{sub.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>Summary by Date</h3>
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Credited</th>
                <th>Absent</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {dateSummaries.map((d) => (
                <tr key={d.date}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{d.date}</td>
                  <td style={{ color: '#34d399' }}>{d.present}</td>
                  <td style={{ color: '#fb7185' }}>{d.absent}</td>
                  <td>{d.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
