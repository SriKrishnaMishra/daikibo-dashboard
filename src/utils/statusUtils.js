import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Clock, Monitor } from 'lucide-react';

export const getStatusIcon = (status) => {
  const base = 'h-5 w-5';
  switch (status) {
    case 'operational':
      return React.createElement(CheckCircle, { className: `${base} text-green-500` });
    case 'warning':
      return React.createElement(AlertTriangle, { className: `${base} text-yellow-500` });
    case 'critical':
      return React.createElement(XCircle, { className: `${base} text-red-500` });
    case 'offline':
      return React.createElement(Clock, { className: `${base} text-gray-500` });
    default:
      return React.createElement(Monitor, { className: `${base} text-gray-400` });
  }
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'operational':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'warning':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'critical':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'offline':
      return 'bg-gray-100 text-gray-800 border-gray-300';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-300';
  }
};

export const getFactoryOverallStatus = (machines) => {
  const statusCounts = machines.reduce((acc, machine) => {
    acc[machine.status] = (acc[machine.status] || 0) + 1;
    return acc;
  }, {});

  if (statusCounts.critical > 0) return 'critical';
  if (statusCounts.warning > 0) return 'warning';
  if (statusCounts.offline > 0) return 'offline';
  return 'operational';
};
