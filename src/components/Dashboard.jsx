import React, { useState } from 'react';
import Header from './Header';
import StatsOverview from './StatsOverview';
import FactoryList from './FactoryList';
import { useData } from '../context/DataContext';

const Dashboard = () => {
  const { loading } = useData();
  const [expandedFactories, setExpandedFactories] = useState({});
  const [expandedMachines, setExpandedMachines] = useState({});

  const toggleFactory = (factoryId) => {
    setExpandedFactories(prev => ({
      ...prev,
      [factoryId]: !prev[factoryId]
    }));
  };

  const toggleMachine = (machineId) => {
    setExpandedMachines(prev => ({
      ...prev,
      [machineId]: !prev[machineId]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsOverview />
        <FactoryList
          expandedFactories={expandedFactories}
          expandedMachines={expandedMachines}
          toggleFactory={toggleFactory}
          toggleMachine={toggleMachine}
        />
      </main>
    </div>
  );
};

export default Dashboard;
