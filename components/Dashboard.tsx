
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { ICONS } from '../constants';
import SecurityAuditModal from './SecurityAuditModal';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [isAuditOpen, setIsAuditOpen] = useState(false);

  const stats = [
    { label: 'Encrypted Files', value: '1,248', icon: <ICONS.File />, color: 'bg-blue-500' },
    { label: 'Secure Sessions', value: '42', icon: <ICONS.Shield />, color: 'bg-indigo-500' },
    { label: 'Avg Latency', value: '12ms', icon: <ICONS.Cpu />, color: 'bg-emerald-500' },
    { label: 'Active Users', value: '156', icon: <ICONS.Users />, color: 'bg-amber-500' }
  ];

  const recentActivity = [
    { user: 'Sarah Chen (Client)', action: 'Uploaded Design Specs', time: '12m ago', security: 'ASCON-128' },
    { user: 'Mike Ross (Dev)', action: 'Requested API Keys', time: '1h ago', security: 'AES-256' },
    { user: 'System Alpha', action: 'Automated Key Rotation', time: '3h ago', security: 'ECDH' },
    { user: 'John Doe (PM)', action: 'Approved Milestone 2', time: '5h ago', security: 'RSA-4096' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="text-slate-500">System running smoothly. All project data is currently encrypted.</p>
        </div>
        <button
          onClick={() => setIsAuditOpen(true)}
          className="mt-4 md:mt-0 flex items-center space-x-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          <ICONS.Shield />
          <span>Security Audit</span>
        </button>
      </div>

      <SecurityAuditModal isOpen={isAuditOpen} onClose={() => setIsAuditOpen(false)} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
            <span className="mr-2"><ICONS.MessageSquare /></span>
            Real-time Activity
          </h3>
          <div className="space-y-6">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">
                    {activity.user.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{activity.user}</p>
                    <p className="text-xs text-slate-500">{activity.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mb-1">{activity.security}</span>
                  <span className="text-xs text-slate-400">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Summary Panel */}
        <div className="bg-indigo-900 rounded-2xl p-8 text-white flex flex-col justify-between shadow-2xl shadow-indigo-200">
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
              <ICONS.Lock />
            </div>
            <h3 className="text-xl font-bold mb-2">Quantum Resilience</h3>
            <p className="text-indigo-200 text-sm leading-relaxed">
              Our ASCON implementation ensures that even resource-constrained mobile nodes can participate in secure end-to-end encryption without compromising project velocity.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-indigo-300">Project Integrity</span>
              <span className="font-mono">100%</span>
            </div>
            <div className="w-full bg-indigo-800 rounded-full h-1.5">
              <div className="bg-indigo-400 h-1.5 rounded-full w-full"></div>
            </div>
            <div className="flex justify-between items-center text-sm pt-4">
              <span className="text-indigo-300">Network Entropy</span>
              <span className="font-mono">High</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
