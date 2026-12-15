import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RefreshCw, Users, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';
import {
  selectGlobalSummary,
  selectSubjectSummaries,
  selectAtRiskStudents,
} from '../store/selectors';
import { fetchStudentsAsync } from '../store/studentsSlice';
import { clearLogs } from '../store/uiSlice';
import TiltCard3D from '../components/TiltCard3D';
import { DonutChart2D, SubjectBarChart2D } from '../components/Charts2D';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const summary = useSelector(selectGlobalSummary);
  const subjectSummaries = useSelector(selectSubjectSummaries);
  const atRisk = useSelector(selectAtRiskStudents);
  const logs = useSelector((state) => state.ui.actionLogs);
  const syncStatus = useSelector((state) => state.students.status);
  const threshold = useSelector((state) => state.filters.threshold);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Command Center // 3D Telemetry</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Centralized Redux Toolkit Store • Real-time Derived Selectors & Middleware Stream
          </p>
        </div>
        <button className="btn-cyber" onClick={() => dispatch(fetchStudentsAsync())}>
          <RefreshCw size={16} className={syncStatus === 'loading' ? 'spin' : ''} />
          {syncStatus === 'loading' ? 'Syncing Store...' : 'Sync Async Store'}
        </button>
      </div>

      {/* Top 3D Perspective KPI Cards */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <TiltCard3D>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cyan)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>TOTAL ROSTER</span>
            <Users size={18} />
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '0.4rem 0' }}>
            {summary.totalStudents}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Registered across departments</div>
        </TiltCard3D>

        <TiltCard3D>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--emerald)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>CREDITED ATTENDANCE</span>
            <CheckCircle2 size={18} />
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '0.4rem 0' }}>
            {summary.overallRate}%
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            P ({summary.present}) + PL ({summary.placed}) + E ({summary.official})
          </div>
        </TiltCard3D>

        <TiltCard3D>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--magenta)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>BELOW {threshold}% ALERT</span>
            <AlertTriangle size={18} />
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', margin: '0.4rem 0', color: '#fb7185' }}>
            {summary.atRiskCount}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Flagged for academic counseling</div>
        </TiltCard3D>

        {/* 3D CSS Rotating Prism Card */}
        <TiltCard3D>
          <div className="holo-scene">
            <div className="holo-cube">
              <div className="holo-face face-front">RTK STORE<br /><strong>ACTIVE</strong></div>
              <div className="holo-face face-back">RATE<br /><strong>{summary.overallRate}%</strong></div>
              <div className="holo-face face-right">LOGS<br /><strong>{summary.totalEntries}</strong></div>
              <div className="holo-face face-left">ALERT<br /><strong>{summary.atRiskCount}</strong></div>
              <div className="holo-face face-top">3D CORE</div>
              <div className="holo-face face-bottom">2026</div>
            </div>
          </div>
        </TiltCard3D>
      </div>

      {/* 2D Analytics Charts */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
            2D Attendance Distribution (P / A / PL / E)
          </h3>
          <DonutChart2D
            present={summary.present}
            absent={summary.absent}
            placed={summary.placed}
            official={summary.official}
          />
        </div>

        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
            2D Subject-Wise Attendance Telemetry
          </h3>
          <SubjectBarChart2D subjects={subjectSummaries} />
        </div>
      </div>

      {/* Bottom Row: At-Risk Watchlist & Redux Middleware Stream */}
      <div className="grid-2">
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.85rem', color: '#fb7185' }}>
            Threshold Watchlist (&lt; {threshold}%)
          </h3>
          {atRisk.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              All students currently meet the {threshold}% attendance threshold.
            </p>
          ) : (
            <table className="cyber-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student</th>
                  <th>Dept</th>
                  <th>Attendance</th>
                </tr>
              </thead>
              <tbody>
                {atRisk.map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.department}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: '#fb7185', fontWeight: 700 }}>
                      {s.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} color="#00f5d4" /> Redux Action Middleware Log
            </h3>
            <button className="btn-ghost" onClick={() => dispatch(clearLogs())} style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
              Clear
            </button>
          </div>
          <div style={{ maxHeight: 220, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {logs.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Dispatch any action to inspect live Redux state transitions...
              </p>
            )}
            {logs.map((log) => (
              <div
                key={log.id}
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 8,
                  background: 'rgba(5, 8, 18, 0.7)',
                  borderLeft: '3px solid var(--cyan)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cyan)' }}>
                  <span>{log.type}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{log.timestamp}</span>
                </div>
                <div style={{ color: '#cbd5e1', marginTop: 2 }}>{log.payloadSummary}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
