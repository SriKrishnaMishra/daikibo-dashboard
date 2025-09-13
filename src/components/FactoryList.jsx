import React from 'react';
import FactoryCard from './FactoryCard';
import { useData } from '../context/DataContext';

const FactoryList = ({ expandedFactories, expandedMachines, toggleFactory, toggleMachine }) => {
  const { factoryData } = useData();

  return (
    <div className="space-y-6">
      {factoryData.map((factory) => (
        <FactoryCard
          key={factory.id}
          factory={factory}
          isExpanded={expandedFactories[factory.id]}
          expandedMachines={expandedMachines}
          onToggleFactory={() => toggleFactory(factory.id)}
          onToggleMachine={toggleMachine}
        />
      ))}
    </div>
  );
};

export default FactoryList;
