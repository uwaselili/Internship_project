import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../api';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [internship, setInternship] = useState(null);
  const [reports, setReports] = useState([]);
  const [newReport, setNewReport] = useState({ week_title: '', description: '' });

  useEffect(() => {
    const usr = JSON.parse(localStorage.getItem('user'));
    if (!usr || usr.role !== 'student') {
      navigate('/login');
    } else {
      setUser(usr);
      fetchData(usr.id);
    }
  }, [navigate]);

  const fetchData = async (id) => {
    try {
      const [intRes, repRes] = await Promise.all([
        api.get(`/internships/student/${id}`),
        api.get('/reports')
      ]);
      if (intRes.data.length > 0) {
        setInternship(intRes.data[0]); // most recent
      }
      setReports(repRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reports', newReport);
      setNewReport({ week_title: '', description: '' });
      fetchData(user.id);
      alert('Report submitted');
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-layout">
      <Sidebar role="student" activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <div className="topbar">
          <h2>Welcome, {user.name}</h2>
        </div>
        
        {activeTab === 'dashboard' && (
          <div className="glass-card" style={{ maxWidth: '600px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>My Internship Overview</h3>
            <p style={{ margin: '1rem 0' }}><strong>Course:</strong> {user.course}</p>
            <p style={{ margin: '1rem 0' }}><strong>Status:</strong> {user.internship_status}</p>
            {internship && (
              <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                <h4>{internship.company_name}</h4>
                <p>Supervisor: {internship.supervisor}</p>
                <p>Start: {new Date(internship.start_date).toLocaleDateString()}</p>
                <p>End: {new Date(internship.end_date).toLocaleDateString()}</p>
              </div>
            )}
            {!internship && <p>You have not been assigned an internship yet.</p>}
          </div>
        )}

        {activeTab === 'reports' && (
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div className="glass-card" style={{ flex: '1 1 300px' }}>
              <h3 style={{ marginBottom: '1rem' }}>Submit Weekly Report</h3>
              <form onSubmit={handleReportSubmit}>
                <div className="input-group">
                  <label>Week Title (e.g. Week 1)</label>
                  <input type="text" value={newReport.week_title} onChange={e => setNewReport({...newReport, week_title: e.target.value})} required />
                </div>
                <div className="input-group">
                  <label>Description of Activities</label>
                  <textarea rows="5" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} value={newReport.description} onChange={e => setNewReport({...newReport, description: e.target.value})} required />
                </div>
                <button type="submit" className="btn">Submit Report</button>
              </form>
            </div>

            <div className="glass-card" style={{ flex: '2 1 500px' }}>
              <h3 style={{ marginBottom: '1rem' }}>My Reports</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {reports.map(r => (
                  <div key={r.id} style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h4>{r.week_title}</h4>
                      <span style={{ fontWeight: 600, color: r.status === 'approved' ? 'var(--success)' : r.status === 'rejected' ? 'var(--error)' : 'orange' }}>
                        {r.status}
                      </span>
                    </div>
                    <p style={{ marginTop: '10px', color: '#555' }}>{r.description}</p>
                    <small style={{ color: '#999', display: 'block', marginTop: '10px' }}>{new Date(r.submitted_at).toLocaleDateString()}</small>
                  </div>
                ))}
                {reports.length === 0 && <p>No reports found.</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
