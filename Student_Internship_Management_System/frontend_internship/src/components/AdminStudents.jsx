import { useState, useEffect } from 'react';
import api from '../api';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  
  // Edit State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data } = await api.get('/students');
      setStudents(data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredStudents = students.filter(s => {
    const matchName = s.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter ? s.internship_status === filter : true;
    return matchName && matchStatus;
  });

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openEditModal = (student) => {
    setEditingStudent({ ...student });
    setIsModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/students/${editingStudent.id}`, editingStudent);
      setIsModalOpen(false);
      fetchStudents();
      alert('Student updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Error updating student');
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '100%', padding: '1.5rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Student Management</h3>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          type="text" 
          placeholder="Search by name..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.9rem', flex: 1 }}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.9rem' }}>
          <option value="">All Statuses</option>
          <option value="Not Assigned">Not Assigned</option>
          <option value="Assigned">Assigned</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f6f8', textAlign: 'left' }}>
              <th style={{ padding: '12px 10px' }}>Name</th>
              <th style={{ padding: '12px 10px' }}>Email</th>
              <th style={{ padding: '12px 10px' }}>Course</th>
              <th style={{ padding: '12px 10px' }}>Status</th>
              <th style={{ padding: '12px 10px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{student.name}</td>
                <td style={{ padding: '10px' }}>{student.email}</td>
                <td style={{ padding: '10px' }}>{student.course}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ fontSize: '0.8rem', backgroundColor: '#f0f0f0', padding: '2px 8px', borderRadius: '12px' }}>
                    {student.internship_status}
                  </span>
                </td>
                <td style={{ padding: '10px', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button 
                      onClick={() => openEditModal(student)} 
                      style={{ color: 'var(--success)', backgroundColor: 'transparent', border: '1px solid var(--success)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(student.id)} 
                      style={{ color: 'white', backgroundColor: 'var(--error)', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="glass-card" style={{ maxWidth: '400px', width: '100%', padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Edit Student</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="input-group">
                <label>Name</label>
                <input 
                  type="text" 
                  value={editingStudent.name} 
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  required 
                />
              </div>
              <div className="input-group">
                <label>Phone</label>
                <input 
                  type="text" 
                  value={editingStudent.phone || ''} 
                  onChange={(e) => setEditingStudent({ ...editingStudent, phone: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>Course</label>
                <input 
                  type="text" 
                  value={editingStudent.course || ''} 
                  onChange={(e) => setEditingStudent({ ...editingStudent, course: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>Internship Status</label>
                <select 
                  value={editingStudent.internship_status} 
                  onChange={(e) => setEditingStudent({ ...editingStudent, internship_status: e.target.value })}
                >
                  <option value="Not Assigned">Not Assigned</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="submit" className="btn" style={{ backgroundColor: 'var(--success)' }}>Save Changes</button>
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  style={{ width: '100%', padding: '0.8rem', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
