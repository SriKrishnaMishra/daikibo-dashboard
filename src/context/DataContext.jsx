import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [factoryData, setFactoryData] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const generateHistory = (currentStatus) => {
    const history = [];
    const statuses = ['operational', 'warning', 'critical', 'offline'];
    for (let i = 23; i >= 0; i--) {
      const date = new Date(Date.now() - i * 60 * 60 * 1000);
      const status = i === 0 ? currentStatus : statuses[Math.floor(Math.random() * statuses.length)];
      history.push({
        timestamp: date,
        status,
        temperature: Math.floor(Math.random() * 40) + 60,
        vibration: Math.random() * 10,
        efficiency: Math.floor(Math.random() * 30) + 70
      });
    }
    return history;
  };

  const generateAlerts = (status) => {
    const alerts = [];
    if (status === 'critical') {
      alerts.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'critical',
        message: 'High temperature detected',
        timestamp: new Date(Date.now() - Math.random() * 60 * 60 * 1000),
        acknowledged: false
      });
    }
    if (status === 'warning') {
      alerts.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'warning',
        message: 'Maintenance due soon',
        timestamp: new Date(Date.now() - Math.random() * 2 * 60 * 60 * 1000),
        acknowledged: Math.random() > 0.5
      });
    }
    return alerts;
  };

  const generateMockData = () => {
    const statuses = ['operational', 'warning', 'critical', 'offline'];
    const machineTypes = ['Assembly Line', 'Quality Control', 'Packaging', 'Welding', 'Painting', 'Testing'];
    const factories = [];

    for (let f = 1; f <= 4; f++) {
      const factory = {
        id: f,
        name: `Factory ${f}`,
        location: f === 1 ? 'Tokyo' : f === 2 ? 'Osaka' : f === 3 ? 'Nagoya' : 'Yokohama',
        coordinates: f === 1 ? [35.6762, 139.6503] : f === 2 ? [34.6937, 135.5023] : f === 3 ? [35.1815, 136.9066] : [35.4437, 139.6380],
        machines: []
      };

      for (let m = 1; m <= 9; m++) {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const machineType = machineTypes[Math.floor(Math.random() * machineTypes.length)];
        const machine = {
          id: `F${f}M${m}`,
          name: `${machineType} ${f}-${m}`,
          type: machineType,
          status,
          temperature: Math.floor(Math.random() * 40) + 60,
          vibration: Math.random() * 10,
          pressure: Math.floor(Math.random() * 50) + 100,
          uptime: Math.floor(Math.random() * 100),
          efficiency: Math.floor(Math.random() * 30) + 70,
          lastMaintenance: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          nextMaintenance: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000),
          operatorId: `OP${Math.floor(Math.random() * 100)}`,
          shiftStart: new Date(Date.now() - Math.random() * 8 * 60 * 60 * 1000),
          history: [],
          alerts: []
        };
        machine.history = generateHistory(status);
        machine.alerts = generateAlerts(status);
        factory.machines.push(machine);
      }

      factories.push(factory);
    }
    return factories;
  };

  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setFactoryData(generateMockData());
      setLastUpdate(new Date());
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(() => {
      refreshData();
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const value = {
    factoryData,
    lastUpdate,
    loading,
    refreshData
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
