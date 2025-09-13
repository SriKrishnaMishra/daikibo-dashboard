import React from 'react';
import { ChevronDown, ChevronRight, MapPin } from 'lucide-react';
import MachineCard from './MachineCard';
import { getStatusColor, getFactoryOverallStatus } from '../utils/statusUtils';

const FactoryCard = ({ factory, isExpanded, expandedMachines, onToggleFactory, onToggleMachine }) => {
  const overallStatus = getFactoryOverallStatus(factory.machines);
  const operationalCount = factory.machines.filter(m => m.status === 'operational').length;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
      <div
        className="p-6 cursor-pointer"
        onClick={onToggleFactory}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="transition-transform duration-200">
              {isExpanded ? (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-400" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-semibold text-gray-900">{factory.name}</h3>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(overallStatus)}`}>
                  {overallStatus.charAt(0).toUpperCase() + overallStatus.slice(1)}
                </div>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <p className="text-sm text-gray-600">{factory.location}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {operationalCount}/{factory.machines.length}
              </div>
              <div className="text-sm text-gray-600">Machines Online</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">
                {Math.round((operationalCount / factory.machines.length) * 100)}%
              </div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
          <div className="p-6">
            <div className="grid gap-4">
              {factory.machines.map((machine) => (
                <MachineCard
                  key={machine.id}
                  machine={machine}
                  isExpanded={expandedMachines[machine.id]}
                  onToggle={() => onToggleMachine(machine.id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FactoryCard;
