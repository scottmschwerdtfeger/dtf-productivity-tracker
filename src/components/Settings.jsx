import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import {
  Users,
  UserPlus,
  Download,
  Upload,
  Trash2,
  AlertTriangle,
  CheckCircle,
  X
} from 'lucide-react';

function Settings() {
  const {
    employees,
    addEmployee,
    removeEmployee,
    exportData,
    importData,
    clearAllData,
    currentUser
  } = useData();

  const [newEmployeeName, setNewEmployeeName] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (newEmployeeName.trim()) {
      addEmployee(newEmployeeName.trim());
      setNewEmployeeName('');
      showToast(`${newEmployeeName} has been added to the team!`);
    }
  };

  const handleRemoveEmployee = (id) => {
    const employee = employees.find(e => e.id === id);
    removeEmployee(id);
    setShowDeleteConfirm(null);
    showToast(`${employee.name} has been removed.`);
  };

  const handleExport = () => {
    exportData();
    showToast('Data exported successfully!');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = importData(event.target.result);
        if (success) {
          showToast('Data imported successfully!');
        } else {
          showToast('Failed to import data. Invalid file format.', 'error');
        }
      };
      reader.readAsText(file);
    }
    // Reset input
    e.target.value = '';
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearConfirm(false);
    showToast('All data has been cleared.');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--gray-900)' }}>
          Settings
        </h2>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Employee Management */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Users size={20} />
              Employee Management
            </h3>
          </div>
          <div className="card-body">
            <div className="settings-section">
              <h3>Add New Employee</h3>
              <form onSubmit={handleAddEmployee} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Full Name (e.g., John Doe)"
                  value={newEmployeeName}
                  onChange={(e) => setNewEmployeeName(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary">
                  <UserPlus size={18} />
                  Add
                </button>
              </form>
            </div>

            <div className="settings-section">
              <h3>Current Employees ({employees.length})</h3>
              <div className="employee-list">
                {employees.map((employee) => (
                  <div key={employee.id} className="employee-list-item">
                    <div className="info">
                      <div
                        className="avatar"
                        style={{ backgroundColor: employee.color }}
                      >
                        {employee.avatar}
                      </div>
                      <span style={{ fontWeight: 500 }}>{employee.name}</span>
                      {currentUser?.id === employee.id && (
                        <span style={{
                          fontSize: '0.75rem',
                          background: 'var(--primary)',
                          color: 'white',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '999px'
                        }}>
                          You
                        </span>
                      )}
                    </div>
                    {showDeleteConfirm === employee.id ? (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveEmployee(employee.id)}
                        >
                          Confirm
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setShowDeleteConfirm(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => setShowDeleteConfirm(employee.id)}
                        title="Remove employee"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}

                {employees.length === 0 && (
                  <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '1rem' }}>
                    No employees yet. Add your first employee above.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div>
          <div className="card mb-2">
            <div className="card-header">
              <h3 className="card-title">
                <Download size={20} />
                Backup & Restore
              </h3>
            </div>
            <div className="card-body">
              <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                Export your data to create a backup, or import a previous backup to restore your data.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={handleExport}>
                  <Download size={18} />
                  Export Data
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={18} />
                  Import Data
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  style={{ display: 'none' }}
                />
              </div>

              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: 'var(--gray-50)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                color: 'var(--gray-600)'
              }}>
                <strong>Tip:</strong> Create regular backups to prevent data loss. Your data is stored in this browser only.
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title" style={{ color: 'var(--danger)' }}>
                <AlertTriangle size={20} />
                Danger Zone
              </h3>
            </div>
            <div className="card-body">
              <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                Clear all data and start fresh. This action cannot be undone.
              </p>

              {showClearConfirm ? (
                <div style={{
                  padding: '1rem',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  <p style={{ fontWeight: 500, color: 'var(--danger)', marginBottom: '1rem' }}>
                    Are you sure? This will delete all employees and their data permanently.
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-danger" onClick={handleClearData}>
                      Yes, Clear Everything
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => setShowClearConfirm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="btn btn-danger"
                  onClick={() => setShowClearConfirm(true)}
                >
                  <Trash2 size={18} />
                  Clear All Data
                </button>
              )}
            </div>
          </div>

          {/* Info Card */}
          <div className="card mt-2">
            <div className="card-body">
              <h4 style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--gray-900)' }}>
                About This App
              </h4>
              <ul style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                paddingLeft: '1.25rem',
                lineHeight: 1.8
              }}>
                <li>Data is stored locally in your browser</li>
                <li>Everyone on this computer shares the same data</li>
                <li>Use Export to backup before clearing browser data</li>
                <li>For best results, use on a shared computer or tablet</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === 'success' ? (
            <CheckCircle size={18} style={{ marginRight: '0.5rem' }} />
          ) : (
            <AlertTriangle size={18} style={{ marginRight: '0.5rem' }} />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default Settings;
