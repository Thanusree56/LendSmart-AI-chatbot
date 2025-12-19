
import React from 'react';
import { Action } from '../types';

interface ActionButtonsProps {
  actions: Action[];
  onActionClick: (payload: string) => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ actions, onActionClick }) => {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {actions.map((action, idx) => (
        <button
          key={idx}
          onClick={() => onActionClick(action.payload)}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 border 
            ${action.type === 'danger' 
              ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' 
              : action.type === 'primary'
              ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 shadow-sm'
              : 'bg-white text-indigo-600 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300'
            }`}
        >
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default ActionButtons;
