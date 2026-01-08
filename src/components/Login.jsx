import React from 'react';
import { useData } from '../context/DataContext';
import { Users } from 'lucide-react';

function Login() {
  const { employees, setCurrentUser } = useData();

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon" style={{ margin: '0 auto', width: 64, height: 64, fontSize: '1.5rem' }}>
            DTF
          </div>
          <h1>Productivity Tracker</h1>
          <p>Select your profile to continue</p>
        </div>
        <div className="login-body">
          <div className="employee-select-grid">
            {employees.map((employee) => (
              <button
                key={employee.id}
                className="employee-select-btn"
                onClick={() => setCurrentUser(employee)}
              >
                <div
                  className="avatar"
                  style={{ backgroundColor: employee.color }}
                >
                  {employee.avatar}
                </div>
                <div className="name">{employee.name}</div>
              </button>
            ))}
          </div>

          {employees.length === 0 && (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--gray-500)' }}>
              <Users size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No employees yet.</p>
              <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                Add employees in the Settings page.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
