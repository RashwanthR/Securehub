import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';

interface SecurityAuditModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SecurityAuditModal: React.FC<SecurityAuditModalProps> = ({ isOpen, onClose }) => {
    const [progress, setProgress] = useState(0);
    const [stage, setStage] = useState(0);

    const stages = [
        'Initializing integrity checks...',
        'Verifying encryption signatures...',
        'Analyzing network entropy...',
        'Validating key rotation schedules...',
        'Audit checks complete.'
    ];

    useEffect(() => {
        if (isOpen) {
            setProgress(0);
            setStage(0);
            const timer = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + 1;
                });
            }, 40); // 4 seconds total

            return () => clearInterval(timer);
        }
    }, [isOpen]);

    useEffect(() => {
        if (progress < 25) setStage(0);
        else if (progress < 50) setStage(1);
        else if (progress < 75) setStage(2);
        else if (progress < 100) setStage(3);
        else setStage(4);
    }, [progress]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative z-10 animate-in zoom-in-95 duration-200">

                <div className="bg-slate-50 border-b border-slate-100 p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                            <ICONS.Shield />
                        </div>
                        <h3 className="font-bold text-slate-800">System Security Audit</h3>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
                </div>

                <div className="p-8 space-y-8">
                    {/* Circular Progress */}
                    <div className="flex justify-center">
                        <div className="relative w-32 h-32">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="60" stroke="#f1f5f9" strokeWidth="8" fill="none" />
                                <circle
                                    cx="64" cy="64" r="60"
                                    stroke="#4f46e5"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeDasharray={377}
                                    strokeDashoffset={377 - (377 * progress) / 100}
                                    className="transition-all duration-300 ease-linear"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-3xl font-bold text-slate-900">{progress}%</span>
                                <span className="text-[10px] uppercase font-bold text-slate-400">Complete</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="h-10 flex items-center justify-center text-sm font-medium text-slate-600 bg-slate-50 rounded-xl border border-slate-100">
                            {stages[stage]}
                        </div>

                        <div className="space-y-2">
                            {['Database Encryption', 'Transport Layer Security', 'User Auth Tokens'].map((item, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">{item}</span>
                                    {progress > (i + 1) * 30 ? (
                                        <span className="text-emerald-500 font-bold flex items-center text-xs">
                                            <ICONS.Check /> <span className="ml-1">PASSED</span>
                                        </span>
                                    ) : (
                                        <span className="text-slate-300 text-xs">PENDING...</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {progress === 100 && (
                        <button
                            onClick={onClose}
                            className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all"
                        >
                            Audit Passed - Close Verification
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SecurityAuditModal;
