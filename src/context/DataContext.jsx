import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const STORAGE_KEYS = {
  EMPLOYEES: 'dtf_employees',
  LOGS: 'dtf_logs',
  CURRENT_USER: 'dtf_current_user',
  DAILY_BARCODES: 'dtf_daily_barcodes'
};

const CATEGORIES = ['Picking', 'Printing', 'Heat-Pressing', 'Shipping'];

// Generate initial employees
const generateInitialEmployees = () => [
  { id: '1', name: 'Alex Martinez', avatar: 'AM', color: '#6366f1' },
  { id: '2', name: 'Jordan Smith', avatar: 'JS', color: '#10b981' },
  { id: '3', name: 'Taylor Johnson', avatar: 'TJ', color: '#f59e0b' },
  { id: '4', name: 'Casey Williams', avatar: 'CW', color: '#ef4444' }
];

// Generate sample data for the past 14 days
const generateSampleLogs = (employees) => {
  const logs = [];
  const today = new Date();

  employees.forEach(emp => {
    for (let i = 13; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      // Skip weekends for realism
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      logs.push({
        id: `${emp.id}-${dateStr}`,
        employeeId: emp.id,
        date: dateStr,
        picking: Math.floor(Math.random() * 80) + 40,
        printing: Math.floor(Math.random() * 60) + 30,
        heatPressing: Math.floor(Math.random() * 50) + 25,
        shipping: Math.floor(Math.random() * 70) + 35
      });
    }
  });

  return logs;
};

// Generate sample barcode data
const generateSampleBarcodes = () => {
  const barcodes = {};
  const today = new Date();

  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    // Random barcode count between 150-350
    barcodes[dateStr] = Math.floor(Math.random() * 200) + 150;
  }

  return barcodes;
};

export function DataProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [logs, setLogs] = useState([]);
  const [dailyBarcodes, setDailyBarcodes] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedEmployees = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
    const storedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);
    const storedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    const storedBarcodes = localStorage.getItem(STORAGE_KEYS.DAILY_BARCODES);

    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    } else {
      const initial = generateInitialEmployees();
      setEmployees(initial);
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(initial));
    }

    if (storedLogs) {
      setLogs(JSON.parse(storedLogs));
    } else {
      const initialEmployees = storedEmployees ? JSON.parse(storedEmployees) : generateInitialEmployees();
      const sampleLogs = generateSampleLogs(initialEmployees);
      setLogs(sampleLogs);
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(sampleLogs));
    }

    if (storedBarcodes) {
      setDailyBarcodes(JSON.parse(storedBarcodes));
    } else {
      const sampleBarcodes = generateSampleBarcodes();
      setDailyBarcodes(sampleBarcodes);
      localStorage.setItem(STORAGE_KEYS.DAILY_BARCODES, JSON.stringify(sampleBarcodes));
    }

    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    setIsLoading(false);
  }, []);

  // Save employees to localStorage whenever they change
  useEffect(() => {
    if (!isLoading && employees.length > 0) {
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
    }
  }, [employees, isLoading]);

  // Save logs to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    }
  }, [logs, isLoading]);

  // Save daily barcodes to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEYS.DAILY_BARCODES, JSON.stringify(dailyBarcodes));
    }
  }, [dailyBarcodes, isLoading]);

  // Save current user to localStorage
  useEffect(() => {
    if (!isLoading) {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    }
  }, [currentUser, isLoading]);

  const addEmployee = (name) => {
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const newEmployee = {
      id: Date.now().toString(),
      name,
      avatar: initials,
      color: colors[employees.length % colors.length]
    };
    setEmployees(prev => [...prev, newEmployee]);
    return newEmployee;
  };

  const removeEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
    setLogs(prev => prev.filter(l => l.employeeId !== id));
    if (currentUser?.id === id) {
      setCurrentUser(null);
    }
  };

  const logEntry = (employeeId, date, data) => {
    const logId = `${employeeId}-${date}`;
    setLogs(prev => {
      const existing = prev.findIndex(l => l.id === logId);
      const newLog = {
        id: logId,
        employeeId,
        date,
        picking: parseInt(data.picking) || 0,
        printing: parseInt(data.printing) || 0,
        heatPressing: parseInt(data.heatPressing) || 0,
        shipping: parseInt(data.shipping) || 0
      };

      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = newLog;
        return updated;
      }
      return [...prev, newLog];
    });
  };

  // Barcode functions
  const setBarcodeCount = (date, count) => {
    setDailyBarcodes(prev => ({
      ...prev,
      [date]: parseInt(count) || 0
    }));
  };

  const getBarcodeCount = (date) => {
    return dailyBarcodes[date] || 0;
  };

  // Get totals for a specific date across all employees
  const getDayTotals = (date) => {
    const dayLogs = logs.filter(l => l.date === date);
    return {
      picking: dayLogs.reduce((sum, l) => sum + (l.picking || 0), 0),
      printing: dayLogs.reduce((sum, l) => sum + (l.printing || 0), 0),
      heatPressing: dayLogs.reduce((sum, l) => sum + (l.heatPressing || 0), 0),
      shipping: dayLogs.reduce((sum, l) => sum + (l.shipping || 0), 0)
    };
  };

  const getEmployeeLogs = (employeeId, days = 7) => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - days + 1);

    return logs
      .filter(l => l.employeeId === employeeId && new Date(l.date) >= startDate)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const getTodayLog = (employeeId) => {
    const today = new Date().toISOString().split('T')[0];
    return logs.find(l => l.employeeId === employeeId && l.date === today);
  };

  const getLeaderboard = (category, days = 7) => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - days + 1);

    const categoryKey = category.toLowerCase().replace('-', '');

    const totals = employees.map(emp => {
      const empLogs = logs.filter(
        l => l.employeeId === emp.id && new Date(l.date) >= startDate
      );
      const total = empLogs.reduce((sum, l) => sum + (l[categoryKey] || 0), 0);
      const average = empLogs.length > 0 ? Math.round(total / empLogs.length) : 0;

      return {
        ...emp,
        total,
        average,
        entries: empLogs.length
      };
    });

    return totals.sort((a, b) => b.total - a.total);
  };

  const getWeeklyTrend = (employeeId, category) => {
    const categoryKey = category.toLowerCase().replace('-', '');
    const empLogs = getEmployeeLogs(employeeId, 14);

    if (empLogs.length < 2) return 0;

    const recent = empLogs.slice(-7);
    const older = empLogs.slice(0, 7);

    const recentAvg = recent.reduce((s, l) => s + (l[categoryKey] || 0), 0) / (recent.length || 1);
    const olderAvg = older.reduce((s, l) => s + (l[categoryKey] || 0), 0) / (older.length || 1);

    if (olderAvg === 0) return recentAvg > 0 ? 100 : 0;
    return Math.round(((recentAvg - olderAvg) / olderAvg) * 100);
  };

  const getStreak = (employeeId) => {
    const empLogs = logs
      .filter(l => l.employeeId === employeeId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    let streak = 0;
    const today = new Date();
    let checkDate = new Date(today);

    for (let i = 0; i < 30; i++) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const hasLog = empLogs.some(l => l.date === dateStr);

      // Skip weekends
      if (checkDate.getDay() === 0 || checkDate.getDay() === 6) {
        checkDate.setDate(checkDate.getDate() - 1);
        continue;
      }

      if (hasLog) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  const exportData = () => {
    const data = {
      employees,
      logs,
      dailyBarcodes,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dtf-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonData) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.employees && data.logs) {
        setEmployees(data.employees);
        setLogs(data.logs);
        if (data.dailyBarcodes) {
          setDailyBarcodes(data.dailyBarcodes);
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const clearAllData = () => {
    const initial = generateInitialEmployees();
    setEmployees(initial);
    setLogs([]);
    setDailyBarcodes({});
    setCurrentUser(null);
    localStorage.clear();
  };

  const value = {
    employees,
    logs,
    dailyBarcodes,
    currentUser,
    isLoading,
    categories: CATEGORIES,
    setCurrentUser,
    addEmployee,
    removeEmployee,
    logEntry,
    setBarcodeCount,
    getBarcodeCount,
    getDayTotals,
    getEmployeeLogs,
    getTodayLog,
    getLeaderboard,
    getWeeklyTrend,
    getStreak,
    exportData,
    importData,
    clearAllData
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
