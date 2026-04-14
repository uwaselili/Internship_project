import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AdminStats from '../components/AdminStats';
import AdminStudents from '../components/AdminStudents';
import AdminInternships from '../components/AdminInternships';
import AdminReports from '../components/AdminReports';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const usr = JSON.parse(localStorage.getItem('user'));
    if (!usr || usr.role !== 'admin') {
      navigate('/login');
    } else {
      setUser(usr);
    }
  }, [navigate]);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <div className="topbar">
          <h2>Welcome, {user.name}</h2>
        </div>
        
        {activeTab === 'dashboard' && <AdminStats />}
        {activeTab === 'students' && <AdminStudents />}
        {activeTab === 'internships' && <AdminInternships />}
        {activeTab === 'reports' && <AdminReports />}
      </div>
    </div>
  );
}
