import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { ICONS } from '../constants';

interface LoginProps {
    onLogin: (user: User) => void;
}

const ROLES = [
    {
        id: 'pm',
        role: UserRole.PM,
        name: 'Alex Rivera',
        avatar: 'https://picsum.photos/seed/alex/200',
        description: 'Manage projects and timelines',
        color: 'indigo'
    },
    {
        id: 'client',
        role: UserRole.CLIENT,
        name: 'Sarah Chen',
        avatar: 'https://picsum.photos/seed/sarah/200',
        description: 'Review progress and approve files',
        color: 'emerald'
    },
    {
        id: 'manager',
        role: UserRole.MANAGER,
        name: 'James Wilson',
        avatar: 'https://picsum.photos/seed/james/200',
        description: 'Oversee company operations',
        color: 'blue'
    },
    {
        id: 'employee',
        role: UserRole.EMPLOYEE,
        name: 'Maria Garcia',
        avatar: 'https://picsum.photos/seed/maria/200',
        description: 'Execute tasks and update status',
        color: 'violet'
    }
];

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = () => {
        if (!selectedRole) return;

        setIsLoading(true);
        // Simulate network delay for a "real" feel
        setTimeout(() => {
            const user = ROLES.find(r => r.id === selectedRole);
            if (user) {
                onLogin({
                    id: user.id,
                    name: user.name,
                    role: user.role,
                    avatar: user.avatar
                });
            }
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="max-w-5xl w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left Side: Branding */}
                <div className="text-white space-y-6 lg: pr-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/30 mb-8">
                        <ICONS.Shield className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
                        Secure your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                            Digital Assets
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                        Enterprise-grade encryption platform for secure project management and communication.
                        Select your role to continue.
                    </p>

                    <div className="flex items-center space-x-4 pt-4 opacity-70">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700"></div>
                            ))}
                        </div>
                        <span className="text-sm font-medium text-slate-500">Trusted by leading teams</span>
                    </div>
                </div>

                {/* Right Side: Login Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    <h2 className="text-2xl font-bold text-white mb-6">Select Access Level</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {ROLES.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => setSelectedRole(role.id)}
                                className={`relative p-4 rounded-xl border text-left transition-all duration-300 group ${selectedRole === role.id
                                        ? 'bg-white/10 border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-start space-x-3">
                                    <img src={role.avatar} alt={role.name} className="w-10 h-10 rounded-full border border-white/10" />
                                    <div>
                                        <h3 className={`font-bold text-sm ${selectedRole === role.id ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                                            {role.role}
                                        </h3>
                                        <p className="text-xs text-slate-400 mt-1">{role.name}</p>
                                    </div>
                                </div>
                                {selectedRole === role.id && (
                                    <div className="absolute top-4 right-4 text-indigo-400">
                                        <div className="w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)]"></div>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleLogin}
                        disabled={!selectedRole || isLoading}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${!selectedRole
                                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02]'
                            }`}
                    >
                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Authenticating...</span>
                            </>
                        ) : (
                            <>
                                <span>Enter Workspace</span>
                                <span>→</span>
                            </>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Login;
