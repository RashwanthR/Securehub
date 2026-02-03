
import React from 'react';
import { User, UserRole } from '../types';

interface TopBarProps {
  currentUser: User;
  onRoleChange: (role: UserRole) => void;
}

const TopBar: React.FC<TopBarProps> = ({ currentUser, onRoleChange }) => {
  return (
    <header className="h-20 glass border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center space-x-4">
        <h2 className="text-lg font-semibold text-slate-800">IT Project Hub</h2>
        <div className="h-4 w-[1px] bg-slate-300"></div>
        <div className="flex items-center space-x-2 text-sm text-slate-500">
          <span>Root</span>
          <span>/</span>
          <span className="text-indigo-600 font-medium">Internal Communication</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-lg">
          {Object.values(UserRole).map((role) => (
            <button
              key={role}
              onClick={() => onRoleChange(role)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                currentUser.role === role
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {role.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3 pl-6 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800 leading-none">{currentUser.name}</p>
            <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-tighter mt-1 leading-none">{currentUser.role}</p>
          </div>
          <img src={currentUser.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-200" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
