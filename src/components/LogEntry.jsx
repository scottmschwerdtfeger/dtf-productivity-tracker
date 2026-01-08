import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import {
  Package,
  Printer,
  Thermometer,
  Truck,
  Save,
  CheckCircle,
  Calendar,
  User
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const categories = [
  { key: 'picking', label: 'Picking', icon: Package, color: '#6366f1' },
  { key: 'printing', label: 'Printing', icon: Printer, color: '#10b981' },
  { key: 'heatPressing', label: 'Heat-Pressing', icon: Thermometer, color: '#f59e0b' },
  { key: 'shipping', label: 'Shipping', icon: Truck, color: '#ef4444' }
];

function LogEntry() {
  const { employees, logEntry, getEmployeeLogs, logs } = useData();

  // Selected employee state - default to first employee
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(
    employees.length > 0 ? employees[0].id : null
  );
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [values, setValues] = useState({
    picking: '',
    printing: '',
    heatPressing: '',
    shipping: ''
  });
  const [saved, setSaved] = useState(false);

  const selectedEmployee = employees.find(e => e.id === selectedEmployeeId);

  // Update selected employee if employees list changes
  useEffect(() => {
    if (employees.length > 0 && !selectedEmployeeId) {
      setSelectedEmployeeId(employees[0].id);
    }
  }, [employees, selectedEmployeeId]);

  // Load existing data for selected date and employee
  useEffect(() => {
    if (!selectedEmployeeId) return;

    const existingLog = logs.find(
      l => l.employeeId === selectedEmployeeId && l.date === selectedDate
    );

    if (existingLog) {
      setValues({
        picking: existingLog.picking.toString(),
        printing: existingLog.printing.toString(),
        heatPressing: existingLog.heatPressing.toString(),
        shipping: existingLog.shipping.toString()
      });
    } else {
      setValues({
        picking: '',
        printing: '',
        heatPressing: '',
        shipping: ''
      });
    }
    setSaved(false);
  }, [selectedDate, selectedEmployeeId, logs]);

  const handleChange = (key, value) => {
    // Only allow numbers
    if (value === '' || /^\d+$/.test(value)) {
      setValues(prev => ({ ...prev, [key]: value }));
      setSaved(false);
    }
  };

  const handleSave = () => {
    if (!selectedEmployeeId) return;
    logEntry(selectedEmployeeId, selectedDate, values);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Get last 7 days of data for the mini chart
  const chartData = selectedEmployeeId
    ? getEmployeeLogs(selectedEmployeeId, 7).map(log => ({
        date: new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' }),
        total: log.picking + log.printing + log.heatPressing + log.shipping
      }))
    : [];

  const totalToday = Object.values(values).reduce(
    (sum, v) => sum + (parseInt(v) || 0),
    0
  );

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  if (employees.length === 0) {
    return (
      <div className="card">
        <div className="card-body" style={{ textAlign: 'center', padding: '3rem' }}>
          <User size={48} style={{ color: 'var(--gray-300)', marginBottom: '1rem' }} />
          <p style={{ color: 'var(--gray-500)' }}>
            No employees yet. Add employees in the Settings page first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--gray-900)' }}>
          Log Entry
        </h2>
      </div>

      <div className="grid grid-2" style={{ gridTemplateColumns: '1fr 350px' }}>
        <div className="card">
          <div className="card-header" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '1rem' }}>
            {/* Employee Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} style={{ color: 'var(--gray-500)' }} />
                <span style={{ fontWeight: 500, color: 'var(--gray-700)' }}>Employee:</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {employees.map(emp => (
                  <button
                    key={emp.id}
                    onClick={() => setSelectedEmployeeId(emp.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: selectedEmployeeId === emp.id
                        ? `2px solid ${emp.color}`
                        : '2px solid var(--gray-200)',
                      background: selectedEmployeeId === emp.id
                        ? `${emp.color}15`
                        : 'white',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: emp.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '0.7rem',
                        fontWeight: 600
                      }}
                    >
                      {emp.avatar}
                    </div>
                    <span style={{
                      fontWeight: selectedEmployeeId === emp.id ? 600 : 400,
                      color: selectedEmployeeId === emp.id ? emp.color : 'var(--gray-700)'
                    }}>
                      {emp.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={18} style={{ color: 'var(--gray-500)' }} />
                <span style={{ fontWeight: 500, color: 'var(--gray-700)' }}>Date:</span>
              </div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="form-input"
                style={{ width: 'auto' }}
              />
              {isToday && (
                <span style={{
                  background: 'var(--secondary)',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 500
                }}>
                  Today
                </span>
              )}
            </div>
          </div>

          <div className="card-body">
            <div className="log-grid">
              {categories.map(({ key, label, icon: Icon, color }) => (
                <div key={key} className="log-input-card">
                  <div
                    className="log-input-icon"
                    style={{ backgroundColor: `${color}15`, color }}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="log-input-label">{label}</div>
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className="form-input form-input-lg"
                    placeholder="0"
                    value={values[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              background: selectedEmployee
                ? `linear-gradient(135deg, ${selectedEmployee.color} 0%, ${selectedEmployee.color}dd 100%)`
                : 'linear-gradient(135deg, var(--primary) 0%, #8b5cf6 100%)',
              borderRadius: 'var(--radius-sm)',
              color: 'white',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Total Units for {selectedEmployee?.name.split(' ')[0] || 'Employee'}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                  {totalToday}
                </div>
              </div>
              <button
                className="btn"
                onClick={handleSave}
                style={{
                  background: 'white',
                  color: selectedEmployee?.color || 'var(--primary)',
                  padding: '0.875rem 1.75rem'
                }}
              >
                {saved ? (
                  <>
                    <CheckCircle size={18} />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Entry
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="card mb-2">
            <div className="card-header">
              <h3 className="card-title">
                {selectedEmployee?.name.split(' ')[0]}'s 7-Day Trend
              </h3>
            </div>
            <div className="card-body">
              <div style={{ height: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={selectedEmployee?.color || '#6366f1'} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={selectedEmployee?.color || '#6366f1'} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        background: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="total"
                      stroke={selectedEmployee?.color || '#6366f1'}
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorTotal)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Quick Tips</h3>
            </div>
            <div className="card-body">
              <ul style={{ fontSize: '0.875rem', color: 'var(--gray-600)', paddingLeft: '1.25rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  Select the employee first, then enter their numbers
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  You can edit past entries by selecting a different date
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  Data is saved automatically to this browser
                </li>
                <li>
                  Use Settings to backup your data regularly
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {saved && (
        <div className="toast success">
          Entry saved for {selectedEmployee?.name}!
        </div>
      )}
    </div>
  );
}

export default LogEntry;
