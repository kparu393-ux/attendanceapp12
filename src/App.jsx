import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  BarChart3,
  FileSpreadsheet,
} from 'lucide-react';
import { setActivePage } from './store/uiSlice';
import DashboardPage from './pages/DashboardPage';
import StudentsPage from './pages/StudentsPage';
import AttendancePage from './pages/AttendancePage';
import AnalyticsPage from './pages/AnalyticsPage';
import ReportsPage from './pages/ReportsPage';

const NAV_ITEMS = [
  { id: 'dashboard', label: '1. Command Center', icon: LayoutDashboard },
  { id: 'students', label: '2. Student Directory', icon: Users },
  { id: 'attendance', label: '3. Mark Attendance', icon: CalendarCheck },
  { id: 'analytics', label: '4. Threshold & Analytics', icon: BarChart3 },
  { id: 'reports', label: '5. Reports & CSV', icon: FileSpreadsheet },
];

export default function App() {
  const dispatch = useDispatch();
  const activePage = useSelector((state) => state.ui.activePage);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand-box">
            <div className="brand-orb">NX</div>
            <div>
              <div className="brand-title">NexusAttend 3D</div>
              <div className="brand-sub">REDUX TOOLKIT v2</div>
            </div>
          </div>

          <nav className="nav-list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => dispatch(setActivePage(item.id))}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ padding: '0.85rem', borderRadius: 12, background: 'rgba(255,255,255,0.03)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <div style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
            ASSIGNMENT 13 // RTK
          </div>
          4 Slices • Memoized Selectors • Async Thunks • LocalStorage Persistence
        </div>
      </aside>

      <main className="main-stage">
        {activePage === 'dashboard' && <DashboardPage />}
        {activePage === 'students' && <StudentsPage />}
        {activePage === 'attendance' && <AttendancePage />}
        {activePage === 'analytics' && <AnalyticsPage />}
        {activePage === 'reports' && <ReportsPage />}
      </main>
    </div>
  );
}
