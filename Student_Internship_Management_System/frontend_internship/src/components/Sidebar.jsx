import { LogOut, Home, Users, Briefcase, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ role, activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const adminMenu = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'internships', label: 'Internships', icon: Briefcase },
    { id: 'reports', label: 'Reports', icon: FileText }
  ];

  const studentMenu = [
    { id: 'dashboard', label: 'Overview', icon: Home },
    { id: 'reports', label: 'My Reports', icon: FileText }
  ];

  const menu = role === 'admin' ? adminMenu : studentMenu;

  return (
    <div className="sidebar">
      <div className="logo">{role === 'admin' ? 'Admin Panel' : 'Student Portal'}</div>
      <div style={{ flex: 1 }}>
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id}
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              style={{ cursor: 'pointer' }}
            >
              <Icon size={20} />
              {item.label}
            </div>
          );
        })}
      </div>
      <div className="nav-link" onClick={handleLogout} style={{ cursor: 'pointer', marginTop: 'auto' }}>
        <LogOut size={20} /> Logout
      </div>
    </div>
  );
}
