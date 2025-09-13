import React from 'react';
import { Factory, Monitor, CheckCircle, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { useData } from '../context/DataContext';

const StatsOverview = () => {
  const { factoryData } = useData();

  const totalMachines = factoryData.reduce((sum, factory) => sum + factory.machines.length, 0);
  const operationalMachines = factoryData.reduce((sum, factory) =>
    sum + factory.machines.filter(m => m.status === 'operational').length, 0);
  const warningMachines = factoryData.reduce((sum, factory) =>
    sum + factory.machines.filter(m => m.status === 'warning').length, 0);
  const criticalMachines = factoryData.reduce((sum, factory) =>
    sum + factory.machines.filter(m => m.status === 'critical').length, 0);

  const uptimePercentage = totalMachines > 0 ? Math.round((operationalMachines / totalMachines) * 100) : 0;

  const avgEfficiency = factoryData.length > 0
    ? Math.round(
        factoryData.reduce(
          (sum, factory) => sum + factory.machines.reduce((machineSum, machine) => machineSum + machine.efficiency, 0) / factory.machines.length,
          0
        ) / factoryData.length
      )
    : 0;

  const stats = [
    {
      title: 'Total Factories',
      value: factoryData.length,
      icon: Factory,
      color: 'blue',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Total Machines',
      value: totalMachines,
      icon: Monitor,
      color: 'indigo',
      bgColor: 'bg-indigo-100',
      iconColor: 'text-indigo-600'
    },
    {
      title: 'Operational',
      value: operationalMachines,
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'System Uptime',
      value: `${uptimePercentage}%`,
      icon: Clock,
      color: 'purple',
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      title: 'Avg Efficiency',
      value: `${avgEfficiency}%`,
      icon: TrendingUp,
      color: 'cyan',
      bgColor: 'bg-cyan-100',
      iconColor: 'text-cyan-600'
    },
    {
      title: 'Alerts',
      value: warningMachines + criticalMachines,
      icon: AlertTriangle,
      color: criticalMachines > 0 ? 'red' : 'yellow',
      bgColor: criticalMachines > 0 ? 'bg-red-100' : 'bg-yellow-100',
      iconColor: criticalMachines > 0 ? 'text-red-600' : 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-6">
          <div className="flex items-center">
            <div className={`p-3 ${stat.bgColor} rounded-lg`}>
              <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
            </div>
            <div className="ml-4 flex-1">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;
