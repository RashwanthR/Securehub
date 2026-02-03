
import React from 'react';
import { ICONS } from '../constants';

interface SidebarProps {
  activeTab: 'dashboard' | 'files' | 'chat' | 'lab';
  setActiveTab: (tab: 'dashboard' | 'files' | 'chat' | 'lab') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: <ICONS.Shield /> },
    { id: 'files', label: 'Secure Files', icon: <ICONS.File /> },
    { id: 'chat', label: 'Communications', icon: <ICONS.MessageSquare /> },
    { id: 'lab', label: 'Security Lab', icon: <ICONS.Cpu /> }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 hidden md:flex">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <ICONS.Lock />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">SecurITy</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-slate-800 text-white shadow-sm ring-1 ring-slate-700' 
                : 'hover:bg-slate-800/50 hover:text-slate-100'
            }`}
          >
            <span className={activeTab === item.id ? 'text-indigo-400' : 'text-slate-500'}>
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">System Status</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-sm text-slate-300">Nodes Secure</span>
          </div>
          <div className="mt-4 bg-indigo-500/10 rounded-lg p-2 flex flex-col">
            <span className="text-[10px] text-indigo-400 font-mono">ENCRYPTION ACTIVE</span>
            <span className="text-[10px] text-slate-400 font-mono">ASCON-128 READY</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
