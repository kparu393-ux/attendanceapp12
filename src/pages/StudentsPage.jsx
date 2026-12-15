import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { UserPlus, Search, Edit3, Trash2, RotateCcw } from 'lucide-react';
import {
  addStudent,
  updateStudent,
  deleteStudent,
  resetDemoStudents,
} from '../store/studentsSlice';
import { deleteAttendanceByStudent } from '../store/attendanceSlice';
import {
  setSearchQuery,
  setDepartment,
  setSemester,
  setSection,
} from '../store/filtersSlice';
import { selectFilteredStudents, selectFilters } from '../store/selectors';

export default function StudentsPage() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const filters = useSelector(selectFilters);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    id: '',
    name: '',
    department: 'CSE',
    semester: 'Sem 5',
    section: 'A',
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id.trim() || !form.name.trim() || !form.email.trim()) return;
    if (editingId) {
      dispatch(updateStudent(form));
      setEditingId(null);
    } else {
      dispatch(addStudent({ ...form, id: form.id.trim().toUpperCase() }));
    }
    setForm({ id: '', name: '', department: 'CSE', semester: 'Sem 5', section: 'A', email: '' });
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setForm(student);
  };

  const handleDelete = (id) => {
    dispatch(deleteStudent(id));
    dispatch(deleteAttendanceByStudent(id));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Directory // CRUD Matrix</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage student ID, name, department, semester, section, and institutional email
          </p>
        </div>
        <button className="btn-ghost" onClick={() => dispatch(resetDemoStudents())}>
          <RotateCcw size={15} /> Restore Sample Roster
        </button>
      </div>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
          {editingId ? `Editing Student: ${editingId}` : 'Register New Student'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '0.85rem' }}>
          <input
            className="input-neon"
            placeholder="Student ID (e.g. STU-1009)"
            value={form.id}
            disabled={Boolean(editingId)}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            required
          />
          <input
            className="input-neon"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <select
            className="select-neon"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          >
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="AI-DS">AI-DS</option>
            <option value="MECH">MECH</option>
          </select>
          <select
            className="select-neon"
            value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })}
          >
            <option value="Sem 1">Sem 1</option>
            <option value="Sem 3">Sem 3</option>
            <option value="Sem 5">Sem 5</option>
            <option value="Sem 7">Sem 7</option>
          </select>
          <select
            className="select-neon"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
          <input
            className="input-neon"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn-cyber">
            <UserPlus size={16} /> {editingId ? 'Save Changes' : 'Add Student'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setEditingId(null);
                setForm({ id: '', name: '', department: 'CSE', semester: 'Sem 5', section: 'A', email: '' });
              }}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* Search & Filter Bar */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-secondary)' }} />
          <input
            className="input-neon"
            style={{ width: '100%', paddingLeft: '2.2rem' }}
            placeholder="Search by Student ID or Name..."
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>

        <select className="select-neon" value={filters.department} onChange={(e) => dispatch(setDepartment(e.target.value))}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="AI-DS">AI-DS</option>
          <option value="MECH">MECH</option>
        </select>

        <select className="select-neon" value={filters.semester} onChange={(e) => dispatch(setSemester(e.target.value))}>
          <option value="ALL">All Semesters</option>
          <option value="Sem 1">Sem 1</option>
          <option value="Sem 3">Sem 3</option>
          <option value="Sem 5">Sem 5</option>
          <option value="Sem 7">Sem 7</option>
        </select>

        <select className="select-neon" value={filters.section} onChange={(e) => dispatch(setSection(e.target.value))}>
          <option value="ALL">All Sections</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table className="cyber-table">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Section</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>{s.id}</td>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td>{s.department}</td>
                <td>{s.semester}</td>
                <td>{s.section}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{s.email}</td>
                <td style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-ghost" onClick={() => startEdit(s)} style={{ padding: '0.35rem 0.6rem' }}>
                    <Edit3 size={14} />
                  </button>
                  <button
                    className="btn-ghost"
                    onClick={() => handleDelete(s.id)}
                    style={{ padding: '0.35rem 0.6rem', borderColor: 'rgba(244,63,94,0.4)', color: '#fb7185' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
