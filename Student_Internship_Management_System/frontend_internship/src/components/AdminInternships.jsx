import { useState, useEffect } from 'react';
import api from '../api';

export default function AdminInternships() {
  const [internships, setInternships] = useState([]);
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ student_id: '', company_name: '', supervisor: '', start_date: '', end_date: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [intRes, stRes] = await Promise.all([api.get('/internships'), api.get('/students')]);
      console.log('Students fetched:', stRes.data);
      setInternships(intRes.data);
      const availableStudents = stRes.data.filter(s => 
        s.internship_status === 'Not Assigned' || 
        !s.internship_status || 
        s.internship_status === ''
      );
      setStudents(availableStudents);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAssign = async (e) => {
    e.preventDefault();
    try {
      await api.post('/internships', formData);
      setFormData({ student_id: '', company_name: '', supervisor: '', start_date: '', end_date: '' });
      fetchData();
      alert('Assigned successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Error assigning');
    }
  };

  const handleComplete = async (id) => {
    try {
      await api.put(`/internships/${id}`, { status: 'completed' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {/* Assign Internship - Minimized */}
      <div className="glass-card" style={{ flex: '1 1 250px', padding: '1rem', boxShadow: 'none' }}>
        <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>Assign Internship</h4>
        <form onSubmit={handleAssign} className="space-y-2">
          <div className="input-group">
            <label style={{ fontSize: '0.75rem', marginBottom: '2px' }}>Student</label>
            <select name="student_id" value={formData.student_id} required onChange={handleChange} disabled={students.length === 0} style={{ padding: '0.4rem', fontSize: '0.85rem' }}>
              {students.length === 0 ? (
                <option value="">No unassigned students</option>
              ) : (
                <>
                  <option value="">Select Student</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </>
              )}
            </select>
          </div>
          <div className="input-group">
            <label style={{ fontSize: '0.75rem', marginBottom: '2px' }}>Company</label>
            <input type="text" name="company_name" required value={formData.company_name} onChange={handleChange} style={{ padding: '0.4rem', fontSize: '0.85rem' }} />
          </div>
          <div className="input-group">
            <label style={{ fontSize: '0.75rem', marginBottom: '2px' }}>Supervisor</label>
            <input type="text" name="supervisor" required value={formData.supervisor} onChange={handleChange} style={{ padding: '0.4rem', fontSize: '0.85rem' }} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="input-group">
              <label style={{ fontSize: '0.75rem', marginBottom: '2px' }}>Start</label>
              <input type="date" name="start_date" required value={formData.start_date} onChange={handleChange} style={{ padding: '0.4rem', fontSize: '0.85rem' }} />
            </div>
            <div className="input-group">
              <label style={{ fontSize: '0.75rem', marginBottom: '2px' }}>End</label>
              <input type="date" name="end_date" required value={formData.end_date} onChange={handleChange} style={{ padding: '0.4rem', fontSize: '0.85rem' }} />
            </div>
          </div>
          <button type="submit" className="btn" style={{ padding: '0.5rem', fontSize: '0.85rem' }}>Assign</button>
        </form>
      </div>

      {/* Internships Table - Minimized */}
      <div className="glass-card" style={{ flex: '2 1 500px', padding: '1rem', overflowX: 'auto', boxShadow: 'none' }}>
        <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>Recent Activity</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f6f8', textAlign: 'left' }}>
              <th style={{ padding: '8px' }}>Student / Company</th>
              <th style={{ padding: '8px' }}>Dates</th>
              <th style={{ padding: '8px' }}>Status</th>
              <th style={{ padding: '8px' }}></th>
            </tr>
          </thead>
          <tbody>
            {internships.map(int => (
              <tr key={int.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>
                  <span style={{ fontWeight: 600 }}>{int.student_name}</span><br/>
                  <small className="text-gray-500">{int.company_name}</small>
                </td>
                <td style={{ padding: '8px' }}>
                  <small>{new Date(int.start_date).toLocaleDateString()} - {new Date(int.end_date).toLocaleDateString()}</small>
                </td>
                <td style={{ padding: '8px' }}>
                  <span style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: int.status === 'completed' ? 'rgba(20, 235, 56, 0.1)' : 'rgba(255, 165, 0, 0.1)', color: int.status === 'completed' ? 'var(--success)' : 'orange', fontSize: '0.75rem', fontWeight: 600 }}>
                    {int.status}
                  </span>
                </td>
                <td style={{ padding: '8px', textAlign: 'right' }}>
                   {int.status === 'ongoing' && <button onClick={() => handleComplete(int.id)} style={{ padding: '3px 8px', fontSize: '0.7rem', borderRadius: '4px', border: '1px solid var(--success)', color: 'var(--success)', backgroundColor: 'transparent', cursor: 'pointer' }}>Finish</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
