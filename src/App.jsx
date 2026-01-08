import React, { useState } from 'react';
import { useData } from './context/DataContext';
import Dashboard from './components/Dashboard';
import LogEntry from './components/LogEntry';
import Settings from './components/Settings';
import {
  LayoutDashboard,
  PenLine,
  Settings as SettingsIcon
} from 'lucide-react';

function App() {
  const { isLoading } = useData();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div className="logo-icon" style={{ margin: '0 auto 1rem', width: 60, height: 60, fontSize: '1.25rem' }}>
            DTF
          </div>
          <p style={{ color: 'var(--gray-500)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'log':
        return <LogEntry />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">DTF</div>
            <span>Productivity Tracker</span>
          </div>
        </div>
      </header>

      <nav className="nav">
        <div className="nav-content">
          <button
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'log' ? 'active' : ''}`}
            onClick={() => setActiveTab('log')}
          >
            <PenLine size={18} />
            <span>Log Entry</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <SettingsIcon size={18} />
            <span>Settings</span>
          </button>
        </div>
      </nav>

      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
