import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Package,
  Printer,
  Thermometer,
  Truck,
  Calendar,
  Barcode,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Trophy,
  Medal,
  Crown,
  Award
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const categoryIcons = {
  picking: Package,
  printing: Printer,
  heatPressing: Thermometer,
  shipping: Truck
};

const categoryColors = {
  picking: '#6366f1',
  printing: '#10b981',
  heatPressing: '#f59e0b',
  shipping: '#ef4444'
};

function TrendIndicator({ value }) {
  if (value > 0) {
    return (
      <span className="mini-stat-trend" style={{ color: 'var(--secondary)' }}>
        <TrendingUp size={12} />
        +{value}%
      </span>
    );
  } else if (value < 0) {
    return (
      <span className="mini-stat-trend" style={{ color: 'var(--danger)' }}>
        <TrendingDown size={12} />
        {value}%
      </span>
    );
  }
  return (
    <span className="mini-stat-trend" style={{ color: 'var(--gray-400)' }}>
      <Minus size={12} />
      0%
    </span>
  );
}

// Threshold percentages for each category (over this = warning)
const categoryThresholds = {
  picking: 105,      // 5% over
  shipping: 105,     // 5% over
  printing: 140,     // 40% over
  heatPressing: 140  // 40% over
};

// Status indicator for verification
function VerificationStatus({ total, barcodes, category }) {
  if (!barcodes || barcodes === 0) {
    return (
      <span style={{ color: 'var(--gray-400)', fontSize: '0.75rem' }}>
        No barcode count set
      </span>
    );
  }

  const percentage = Math.round((total / barcodes) * 100);
  const diff = total - barcodes;
  const threshold = categoryThresholds[category] || 105;

  // Check if over the category-specific threshold
  if (percentage > threshold) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#dc2626' }}>
        <XCircle size={14} />
        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
          +{diff} over ({percentage}%)
        </span>
      </div>
    );
  } else if (percentage >= 85) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#16a34a' }}>
        <CheckCircle size={14} />
        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
          On track ({percentage}%)
        </span>
      </div>
    );
  } else {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#ca8a04' }}>
        <AlertTriangle size={14} />
        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
          {diff} under ({percentage}%)
        </span>
      </div>
    );
  }
}

const leaderboardCategories = [
  { key: 'picking', label: 'Picking', icon: Package, color: '#6366f1' },
  { key: 'printing', label: 'Printing', icon: Printer, color: '#10b981' },
  { key: 'heatPressing', label: 'Heat-Pressing', icon: Thermometer, color: '#f59e0b' },
  { key: 'shipping', label: 'Shipping', icon: Truck, color: '#ef4444' }
];

const timeRanges = [
  { key: 7, label: 'This Week' },
  { key: 14, label: '2 Weeks' },
  { key: 30, label: 'This Month' }
];

function Dashboard() {
  const { employees, getEmployeeLogs, getWeeklyTrend, logs, getBarcodeCount, setBarcodeCount, getDayTotals, getLeaderboard } = useData();

  // Stats date state
  const [statsDate, setStatsDate] = useState(new Date().toISOString().split('T')[0]);
  const [statsDateOption, setStatsDateOption] = useState('today');

  // Barcode input state
  const [barcodeInput, setBarcodeInput] = useState('');

  // Leaderboard state (independent from other sections)
  const [leaderboardCategory, setLeaderboardCategory] = useState('picking');
  const [leaderboardTimeRange, setLeaderboardTimeRange] = useState(7);

  // Get yesterday's date
  const getYesterday = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  };

  // Handle stats date change
  const handleStatsDateChange = (option) => {
    setStatsDateOption(option);
    if (option === 'today') {
      setStatsDate(new Date().toISOString().split('T')[0]);
    } else if (option === 'yesterday') {
      setStatsDate(getYesterday());
    }
  };

  // Get log for a specific date
  const getLogForDate = (employeeId, date) => {
    return logs.find(l => l.employeeId === employeeId && l.date === date);
  };

  // Get current barcode count for selected date
  const currentBarcodes = getBarcodeCount(statsDate);
  const dayTotals = getDayTotals(statsDate);

  // Handle barcode save
  const handleBarcodeSave = () => {
    if (barcodeInput) {
      setBarcodeCount(statsDate, barcodeInput);
      setBarcodeInput('');
    }
  };

  // Leaderboard data
  const currentLeaderboardCategory = leaderboardCategories.find(c => c.key === leaderboardCategory);
  const leaderboardData = getLeaderboard(leaderboardCategory, leaderboardTimeRange);
  const leaderboardChartData = leaderboardData.map((emp) => ({
    name: emp.name.split(' ')[0],
    total: emp.total,
    color: emp.color
  }));

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown size={16} style={{ color: '#eab308' }} />;
      case 2:
        return <Medal size={16} style={{ color: '#94a3b8' }} />;
      case 3:
        return <Medal size={16} style={{ color: '#ea580c' }} />;
      default:
        return null;
    }
  };

  const formatStatsDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date().toISOString().split('T')[0];
    const yesterday = getYesterday();

    if (dateStr === today) {
      return 'Today';
    } else if (dateStr === yesterday) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--gray-900)' }}>
          Team Dashboard
        </h2>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Verification Panel */}
      <div className="card mb-3">
        <div className="card-header">
          <h3 className="card-title">
            <Barcode size={20} />
            Daily Verification - {formatStatsDate(statsDate)}
          </h3>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              value={statsDateOption}
              onChange={(e) => handleStatsDateChange(e.target.value)}
              className="form-input"
              style={{ width: 'auto', padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="custom">Pick a Date</option>
            </select>

            {statsDateOption === 'custom' && (
              <input
                type="date"
                value={statsDate}
                onChange={(e) => setStatsDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="form-input"
                style={{ width: 'auto', padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              />
            )}
          </div>
        </div>
        <div className="card-body">
          {/* Barcode Input Row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem',
            background: 'linear-gradient(135deg, #dbeafe 0%, #ede9fe 100%)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Barcode size={20} style={{ color: 'var(--primary)' }} />
              <span style={{ fontWeight: 600, color: 'var(--gray-700)' }}>Orders/Barcodes:</span>
            </div>
            {currentBarcodes > 0 ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <span style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--primary)'
                }}>
                  {currentBarcodes}
                </span>
                <span style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
                  orders for this day
                </span>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Update count"
                    value={barcodeInput}
                    onChange={(e) => {
                      if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                        setBarcodeInput(e.target.value);
                      }
                    }}
                    className="form-input"
                    style={{ width: '120px', padding: '0.5rem 0.75rem' }}
                  />
                  <button className="btn btn-primary btn-sm" onClick={handleBarcodeSave}>
                    Update
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter barcode count"
                  value={barcodeInput}
                  onChange={(e) => {
                    if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                      setBarcodeInput(e.target.value);
                    }
                  }}
                  className="form-input"
                  style={{ width: '160px', padding: '0.5rem 0.75rem' }}
                />
                <button className="btn btn-primary btn-sm" onClick={handleBarcodeSave}>
                  Set Count
                </button>
                <span style={{ color: 'var(--gray-500)', fontSize: '0.875rem', marginLeft: '0.5rem' }}>
                  (How many orders/barcodes for this day?)
                </span>
              </div>
            )}
          </div>

          {/* Comparison Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem'
          }}>
            {[
              { key: 'picking', label: 'Picking', icon: Package, color: '#6366f1' },
              { key: 'printing', label: 'Printing', icon: Printer, color: '#10b981' },
              { key: 'heatPressing', label: 'Heat-Press', icon: Thermometer, color: '#f59e0b' },
              { key: 'shipping', label: 'Shipping', icon: Truck, color: '#ef4444' }
            ].map(({ key, label, icon: Icon, color }) => (
              <div key={key} style={{
                padding: '1rem',
                background: 'var(--gray-50)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <Icon size={16} style={{ color }} />
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--gray-600)',
                    textTransform: 'uppercase'
                  }}>
                    {label}
                  </span>
                </div>
                <div style={{
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  color: 'var(--gray-900)'
                }}>
                  {dayTotals[key]}
                </div>
                <div style={{ marginTop: '0.5rem' }}>
                  <VerificationStatus
                    total={dayTotals[key]}
                    barcodes={currentBarcodes}
                    category={key}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          {currentBarcodes > 0 && (() => {
            // Check each category against its specific threshold
            const hasWarning =
              dayTotals.picking > currentBarcodes * (categoryThresholds.picking / 100) ||
              dayTotals.shipping > currentBarcodes * (categoryThresholds.shipping / 100) ||
              dayTotals.printing > currentBarcodes * (categoryThresholds.printing / 100) ||
              dayTotals.heatPressing > currentBarcodes * (categoryThresholds.heatPressing / 100);

            return (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: hasWarning ? '#fef2f2' : '#f0fdf4',
                borderRadius: 'var(--radius-sm)',
                borderLeft: `4px solid ${hasWarning ? '#dc2626' : '#16a34a'}`
              }}>
                {hasWarning ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc2626' }}>
                    <AlertTriangle size={18} />
                    <span style={{ fontWeight: 600 }}>
                      Warning: Some totals exceed their threshold. Review employee entries.
                    </span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#16a34a' }}>
                    <CheckCircle size={18} />
                    <span style={{ fontWeight: 600 }}>
                      All totals are within expected range based on {currentBarcodes} barcodes.
                    </span>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Employee Stats Section */}
      <div className="card mb-3">
        <div className="card-header">
          <h3 className="card-title">
            <Calendar size={20} />
            Individual Stats - {formatStatsDate(statsDate)}
          </h3>
        </div>
        <div className="card-body" style={{ padding: '1rem' }}>
          <div className="dashboard-grid">
            {employees.map((employee) => {
              const dayLog = getLogForDate(employee.id, statsDate);

              return (
                <div key={employee.id} className="employee-row">
                  <div className="employee-info">
                    <div
                      className="avatar"
                      style={{ backgroundColor: employee.color }}
                    >
                      {employee.avatar}
                    </div>
                    <div className="details">
                      <h3>{employee.name}</h3>
                    </div>
                  </div>

                  <div className="employee-stats">
                    {['picking', 'printing', 'heatPressing', 'shipping'].map((cat) => {
                      const Icon = categoryIcons[cat];
                      const trend = getWeeklyTrend(employee.id, cat);
                      const value = dayLog ? dayLog[cat] : '-';

                      return (
                        <div key={cat} className="mini-stat">
                          <div className="mini-stat-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                            <Icon size={12} style={{ color: categoryColors[cat] }} />
                            {cat === 'heatPressing' ? 'Heat-Press' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                          </div>
                          <div className="mini-stat-value">{value}</div>
                          <TrendIndicator value={trend} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {employees.length === 0 && (
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--gray-500)' }}>
              No employees yet. Add employees in the Settings page.
            </p>
          </div>
        </div>
      )}

      {/* Leaderboard Section */}
      {employees.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-2 mt-3">
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--gray-900)' }}>
              Leaderboard
            </h2>
            <div className="flex gap-1">
              {timeRanges.map(({ key, label }) => (
                <button
                  key={key}
                  className={`btn btn-sm ${leaderboardTimeRange === key ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setLeaderboardTimeRange(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="leaderboard-tabs">
            {leaderboardCategories.map(({ key, label, icon: Icon, color }) => (
              <button
                key={key}
                className={`leaderboard-tab ${leaderboardCategory === key ? 'active' : ''}`}
                onClick={() => setLeaderboardCategory(key)}
                style={leaderboardCategory === key ? { backgroundColor: color, borderColor: color } : {}}
              >
                <Icon size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                {label}
              </button>
            ))}
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 400px', gap: '1.5rem' }}>
            {/* Leaderboard List */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">
                  <Trophy size={20} style={{ color: currentLeaderboardCategory.color }} />
                  {currentLeaderboardCategory.label} Rankings
                </h3>
                <span style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                  Last {leaderboardTimeRange} days
                </span>
              </div>
              <div className="card-body">
                <div className="leaderboard-list">
                  {leaderboardData.map((employee, index) => {
                    const rank = index + 1;

                    return (
                      <div
                        key={employee.id}
                        className={`leaderboard-item rank-${rank}`}
                      >
                        <div className="rank-badge">
                          {getRankIcon(rank) || rank}
                        </div>
                        <div className="leaderboard-info">
                          <div
                            className="avatar"
                            style={{ backgroundColor: employee.color }}
                          >
                            {employee.avatar}
                          </div>
                          <div>
                            <div className="name">{employee.name}</div>
                          </div>
                        </div>
                        <div className="leaderboard-score">
                          <div className="total">{employee.total}</div>
                          <div className="avg">
                            ~{employee.average}/day
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {leaderboardData.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--gray-500)' }}>
                      No data available for this period.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bar Chart */}
            <div>
              <div className="card mb-2">
                <div className="card-header">
                  <h3 className="card-title">
                    <TrendingUp size={20} />
                    Visual Comparison
                  </h3>
                </div>
                <div className="card-body">
                  <div style={{ height: 250 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={leaderboardChartData} layout="vertical">
                        <XAxis type="number" tick={{ fontSize: 12 }} />
                        <YAxis
                          dataKey="name"
                          type="category"
                          tick={{ fontSize: 12 }}
                          width={60}
                        />
                        <Tooltip
                          contentStyle={{
                            background: 'white',
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                          }}
                        />
                        <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                          {leaderboardChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Top Stats */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">
                    <Award size={20} style={{ color: '#f59e0b' }} />
                    Category Stats
                  </h3>
                </div>
                <div className="card-body">
                  {leaderboardData.length > 0 && (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      <div className="stat-card" style={{ background: 'linear-gradient(135deg, #fef9c3 0%, white 100%)' }}>
                        <div className="stat-label">Leader</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: '50%',
                              backgroundColor: leaderboardData[0].color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontSize: '0.75rem',
                              fontWeight: 600
                            }}
                          >
                            {leaderboardData[0].avatar}
                          </div>
                          <span style={{ fontWeight: 600 }}>{leaderboardData[0].name}</span>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="stat-card">
                          <div className="stat-label">Total Units</div>
                          <div className="stat-value" style={{ fontSize: '1.5rem' }}>
                            {leaderboardData.reduce((sum, e) => sum + e.total, 0)}
                          </div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-label">Team Avg</div>
                          <div className="stat-value" style={{ fontSize: '1.5rem' }}>
                            {Math.round(
                              leaderboardData.reduce((sum, e) => sum + e.average, 0) /
                                leaderboardData.length
                            )}
                            <span style={{ fontSize: '0.875rem', fontWeight: 400, color: 'var(--gray-500)' }}>/day</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
