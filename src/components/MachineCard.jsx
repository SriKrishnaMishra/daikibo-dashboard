import React from 'react';
import { ChevronDown, ChevronRight, Thermometer, Activity, Gauge, Calendar, User, Bell } from 'lucide-react';
import { getStatusIcon, getStatusColor } from '../utils/statusUtils';

const MachineCard = ({ machine, isExpanded, onToggle }) => {
  return (
    <div className="border border-gray-200 rounded-lg hover:border-gray-300 transition-colors duration-200">
      <div
        className="p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="transition-transform duration-200">
              {isExpanded ? (
                <ChevronDown className="h-4 w-4 text-gray-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-gray-400" />
              )}
            </div>

            {getStatusIcon(machine.status)}

            <div>
              <h4 className="font-medium text-gray-900">{machine.name}</h4>
              <p className="text-sm text-gray-600">{machine.type}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Thermometer className="h-4 w-4 text-red-400" />
                <span className="text-gray-600">Temp:</span>
                <span className="font-medium">{machine.temperature}°C</span>
              </div>
              <div className="flex items-center space-x-1">
                <Gauge className="h-4 w-4 text-blue-400" />
                <span className="text-gray-600">Efficiency:</span>
                <span className="font-medium">{machine.efficiency}%</span>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(machine.status)}`}>
              {machine.status.charAt(0).toUpperCase() + machine.status.slice(1)}
            </div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 bg-gray-50 animate-in slide-in-from-top-2 duration-200">
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Machine Details */}
              <div>
                <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Activity className="h-5 w-5 text-blue-500 mr-2" />
                  Machine Telemetry
                </h5>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-red-400" />
                      <span className="text-gray-600">Temperature:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.temperature}°C</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-green-400" />
                      <span className="text-gray-600">Vibration:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.vibration.toFixed(2)} Hz</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Gauge className="h-4 w-4 text-blue-400" />
                      <span className="text-gray-600">Pressure:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.pressure} PSI</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Gauge className="h-4 w-4 text-purple-400" />
                      <span className="text-gray-600">Efficiency:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.efficiency}%</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-orange-400" />
                      <span className="text-gray-600">Last Maintenance:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.lastMaintenance.toLocaleDateString()}</span>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-indigo-400" />
                      <span className="text-gray-600">Operator ID:</span>
                    </div>
                    <span className="font-semibold text-gray-900">{machine.operatorId}</span>
                  </div>
                </div>
              </div>

              {/* Status History */}
              <div>
                <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Bell className="h-5 w-5 text-yellow-500 mr-2" />
                  24 Hour Status History
                </h5>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex space-x-1 mb-3">
                    {machine.history.map((entry, index) => (
                      <div
                        key={index}
                        className={`flex-1 h-8 rounded-sm transition-all duration-200 hover:scale-105 ${
                          entry.status === 'operational' ? 'bg-green-400' :
                          entry.status === 'warning' ? 'bg-yellow-400' :
                          entry.status === 'critical' ? 'bg-red-400' : 'bg-gray-400'
                        }`}
                        title={`${entry.timestamp.toLocaleTimeString()}: ${entry.status} - Temp: ${entry.temperature}°C - Efficiency: ${entry.efficiency}%`}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between text-xs text-gray-500 mb-4">
                    <span>24h ago</span>
                    <span>12h ago</span>
                    <span>Now</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                      <span>Operational</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                      <span>Warning</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-red-400 rounded"></div>
                      <span>Critical</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-gray-400 rounded"></div>
                      <span>Offline</span>
                    </div>
                  </div>
                </div>

                {/* Alerts */}
                {machine.alerts && machine.alerts.length > 0 && (
                  <div className="mt-4">
                    <h6 className="font-medium text-gray-900 mb-2">Active Alerts</h6>
                    <div className="space-y-2">
                      {machine.alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={`p-3 rounded-lg border-l-4 ${
                            alert.type === 'critical'
                              ? 'bg-red-50 border-red-400 text-red-700'
                              : 'bg-yellow-50 border-yellow-400 text-yellow-700'
                          } ${alert.acknowledged ? 'opacity-60' : ''}`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">{alert.message}</p>
                              <p className="text-xs mt-1">
                                {alert.timestamp.toLocaleString()}
                                {alert.acknowledged && ' • Acknowledged'}
                              </p>
                            </div>
                            {!alert.acknowledged && (
                              <Bell className="h-4 w-4 animate-pulse" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MachineCard;
