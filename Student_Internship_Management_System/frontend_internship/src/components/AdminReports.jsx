import { useState, useEffect } from 'react';
import api from '../api';

export default function AdminReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const { data } = await api.get('/reports');
      setReports(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/reports/${id}`, { status });
      fetchReports();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '100%', padding: '1rem', boxShadow: 'none' }}>
      <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Latest Weekly Reports</h4>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {reports.map(r => (
          <div key={r.id} style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h5 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{r.week_title}</h5>
                <p style={{ fontSize: '0.75rem', color: 'gray' }}>By {r.student_name}</p>
              </div>
              <span style={{ fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#f0f0f0', color: r.status === 'approved' ? 'var(--success)' : r.status === 'rejected' ? 'var(--error)' : 'orange', fontWeight: 600 }}>
                {r.status}
              </span>
            </div>
            <p style={{ margin: '0.75rem 0', fontSize: '0.85rem', color: '#444', lineHeight: '1.4' }}>{r.description}</p>
            
            {r.status === 'pending' && (
              <div style={{ display: 'flex', gap: '8px', marginTop: '0.5rem' }}>
                <button onClick={() => handleStatusUpdate(r.id, 'approved')} style={{ padding: '4px 12px', fontSize: '0.75rem', border: 'none', backgroundColor: 'var(--success)', color: 'white', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}>Approve</button>
                <button onClick={() => handleStatusUpdate(r.id, 'rejected')} style={{ padding: '4px 12px', fontSize: '0.75rem', border: 'none', backgroundColor: 'var(--error)', color: 'white', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}>Reject</button>
              </div>
            )}
          </div>
        ))}
        {reports.length === 0 && <p style={{ fontSize: '0.85rem', color: 'gray' }}>No reports submitted yet.</p>}
      </div>
    </div>
  );
}
