
import React, { useState, useEffect } from 'react';
import { UserRole, User, ProjectFile, EncryptionAlgorithm } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SecureFiles from './components/SecureFiles';
import ChatRoom from './components/ChatRoom';
import EncryptionLab from './components/EncryptionLab';
import TopBar from './components/TopBar';
import Login from './components/Login';

const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  role: UserRole.PM,
  avatar: 'https://picsum.photos/seed/alex/200'
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'files' | 'chat' | 'lab'>('dashboard');
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);
  const [notification, setNotification] = useState<string | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    showNotification(`Welcome back, ${user.name}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('dashboard');
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    showNotification(`Switched to ${role} view`);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 relative">
        {/* Top Header */}
        <TopBar
          currentUser={currentUser}
          onRoleChange={handleRoleChange}
        />
        <button
          onClick={handleLogout}
          className="absolute top-4 right-20 text-xs font-bold text-slate-400 hover:text-slate-600 z-50 uppercase tracking-widest px-4 py-2 border border-slate-200 rounded-lg bg-white"
        >
          Logout
        </button>

        {/* Dynamic View */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && <Dashboard user={currentUser} />}
          {activeTab === 'files' && <SecureFiles user={currentUser} notify={showNotification} />}
          {activeTab === 'chat' && <ChatRoom user={currentUser} />}
          {activeTab === 'lab' && <EncryptionLab />}
        </main>

        {/* Notification Toast */}
        {notification && (
          <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-bounce flex items-center space-x-2 z-50">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">{notification}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
