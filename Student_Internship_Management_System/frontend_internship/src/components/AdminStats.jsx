import { useState, useEffect } from 'react';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminStats() {
  const [stats, setStats] = useState({ total_students: 0, active_internships: 0, completed_internships: 0 });

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => setStats(data)).catch(console.error);
  }, []);

  const data = [
    { name: 'Students', value: stats.total_students },
    { name: 'Active', value: stats.active_internships },
    { name: 'Done', value: stats.completed_internships }
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="glass-card" style={{ flex: 1, textAlign: 'center', backgroundColor: 'var(--primary-200)', color: 'white', padding: '1rem', boxShadow: 'none' }}>
          <h4 style={{ color: 'white', fontSize: '0.85rem' }}>Total Students</h4>
          <h2 style={{ color: 'white', margin: '0.5rem 0' }}>{stats.total_students}</h2>
        </div>
        <div className="glass-card" style={{ flex: 1, textAlign: 'center', backgroundColor: 'var(--primary-200)', color: 'white', padding: '1rem', boxShadow: 'none' }}>
          <h4 style={{ color: 'white', fontSize: '0.85rem' }}>Active Interns</h4>
          <h2 style={{ color: 'white', margin: '0.5rem 0' }}>{stats.active_internships}</h2>
        </div>
        <div className="glass-card" style={{ flex: 1, textAlign: 'center', backgroundColor: 'var(--primary-200)', color: 'white', padding: '1rem', boxShadow: 'none' }}>
          <h4 style={{ color: 'white', fontSize: '0.85rem' }}>Graduated</h4>
          <h2 style={{ color: 'white', margin: '0.5rem 0' }}>{stats.completed_internships}</h2>
        </div>
      </div>
      
      <div className="glass-card" style={{ maxWidth: '100%', height: '300px', padding: '1rem', boxShadow: 'none' }}>
        <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Growth Metrics</h4>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={data}>
            <XAxis dataKey="name" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Bar dataKey="value" fill="var(--primary-100)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
