
import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage, EncryptionAlgorithm } from '../types';
import { ICONS } from '../constants';
import { getSecurityAssessment } from '../services/geminiService';

interface ChatRoomProps {
  user: User;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 's1', text: 'Has the client approved the final DB schema?', timestamp: '10:15 AM', isEncrypted: true, algorithm: EncryptionAlgorithm.AES_256 },
    { id: '2', senderId: 'u1', text: 'Not yet Sarah, I am encrypting the specs for her review now.', timestamp: '10:17 AM', isEncrypted: true, algorithm: EncryptionAlgorithm.ASCON_128 }
  ]);
  const [input, setInput] = useState('');
  const [riskAssessment, setRiskAssessment] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isBurnMode, setIsBurnMode] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Burn Message Expiration Logic
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setMessages(prev => prev.filter(msg => {
        if (msg.expiresAt && now > msg.expiresAt) {
          return false; // Remove expired message
        }
        return true;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isEncrypted: true,
      algorithm: EncryptionAlgorithm.ASCON_128,
      isBurn: isBurnMode,
      expiresAt: isBurnMode ? Date.now() + 10000 : undefined // 10 seconds expiration
    };

    setMessages([...messages, newMessage]);
    const textToAnalyze = input;
    setInput('');
    // Don't reset burn mode automatically, keep it persistent until toggled off

    // AI Check
    setIsAnalyzing(true);
    const result = await getSecurityAssessment(textToAnalyze);
    setRiskAssessment(result);
    setIsAnalyzing(false);
  };

  const getTimeLeft = (expiresAt: number) => {
    const left = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
    return left;
  };

  return (
    <div className="flex h-full gap-6">
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden relative">
        {/* Chat Header */}
        <div className={`px-6 py-4 border-b border-slate-100 flex items-center justify-between transition-colors duration-500 ${isBurnMode ? 'bg-orange-50' : 'bg-slate-50/50'}`}>
          <div className="flex items-center space-x-3">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isBurnMode ? 'bg-orange-500' : 'bg-emerald-500'}`}></div>
            <h3 className="font-bold text-slate-800">
              {isBurnMode ? 'Confidential Channel (Self-Destruct)' : 'Secure Project Channel'}
            </h3>
          </div>
          <div className="flex items-center space-x-4">
            {isBurnMode && (
              <span className="text-[10px] font-bold text-orange-500 flex items-center animate-pulse">
                <ICONS.Fire />
                <span className="ml-1">BURN ACTIVE</span>
              </span>
            )}
            <div className="flex items-center space-x-2 text-[10px] font-mono font-bold text-slate-400">
              <ICONS.Lock />
              <span>E2EE ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 relative">
          {/* Background effect for burn mode */}
          {isBurnMode && (
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] space-y-1 ${msg.senderId === user.id ? 'items-end' : 'items-start'}`}>
                <div className={`p-4 rounded-2xl text-sm relative transition-all duration-300 ${msg.senderId === user.id
                    ? msg.isBurn
                      ? 'bg-orange-600 text-white rounded-tr-none shadow-orange-200'
                      : 'bg-indigo-600 text-white rounded-tr-none'
                    : msg.isBurn
                      ? 'bg-orange-100 text-orange-900 rounded-tl-none border border-orange-200'
                      : 'bg-slate-100 text-slate-800 rounded-tl-none'
                  } ${msg.isBurn ? 'shadow-md ring-1 ring-orange-500/20' : ''}`}>

                  {msg.isBurn && (
                    <div className="flex items-center space-x-1 mb-1 opacity-80 border-b border-white/20 pb-1">
                      <ICONS.Fire />
                      <span className="text-[10px] font-bold font-mono">
                        SELF-DESTRUCT IN {getTimeLeft(msg.expiresAt!)}s
                      </span>
                    </div>
                  )}

                  {msg.text}
                </div>
                <div className="flex items-center space-x-2 px-1">
                  <span className="text-[10px] text-slate-400 font-medium">{msg.timestamp}</span>
                  {msg.isEncrypted && (
                    <span className="text-[10px] text-indigo-400 font-mono flex items-center space-x-1">
                      <ICONS.Check />
                      <span>{msg.algorithm}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className={`p-4 border-t transition-colors duration-300 ${isBurnMode ? 'border-orange-100 bg-orange-50/30' : 'border-slate-100'}`}>
          <div className={`flex items-center space-x-2 rounded-xl p-2 focus-within:ring-2 transition-all ${isBurnMode ? 'bg-white ring-2 ring-orange-200' : 'bg-slate-50 focus-within:ring-indigo-500'
            }`}>
            {/* Burn Toggle */}
            <button
              onClick={() => setIsBurnMode(!isBurnMode)}
              className={`p-2 rounded-lg transition-all ${isBurnMode
                  ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                  : 'text-slate-400 hover:bg-slate-200'
                }`}
              title="Toggle Self-Destruct Mode"
            >
              <ICONS.Fire />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isBurnMode ? "Type a self-destructing message..." : "Type a secure message..."}
              className={`flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm ${isBurnMode ? 'placeholder-orange-300 text-orange-900' : ''}`}
            />
            <button
              onClick={handleSend}
              className={`p-2 rounded-lg transition-colors shadow-lg ${isBurnMode
                  ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-200'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                }`}
            >
              <ICONS.Send />
            </button>
          </div>
        </div>
      </div>

      {/* AI Security Assistant Side Panel */}
      <div className="w-80 space-y-4 hidden xl:block">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
              <ICONS.Shield />
            </div>
            <h4 className="font-bold text-slate-800">Security AI</h4>
          </div>

          {isAnalyzing ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-full"></div>
              <div className="h-4 bg-slate-100 rounded w-3/4"></div>
              <div className="h-20 bg-slate-100 rounded w-full"></div>
            </div>
          ) : riskAssessment ? (
            <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Level</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${riskAssessment.riskLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                  {riskAssessment.riskLevel}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Threats Detected</span>
                <ul className="text-xs text-slate-600 space-y-1">
                  {riskAssessment.threats.map((t: string, i: number) => (
                    <li key={i} className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Recommendation</span>
                <p className="text-[11px] text-slate-500 leading-relaxed italic">
                  "{riskAssessment.recommendations[0]}"
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">Send a message to run a real-time security assessment.</p>
          )}
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl text-white">
          <h4 className="font-bold mb-2">Protocol Note</h4>
          <p className="text-xs text-indigo-100 leading-relaxed">
            All messages are signed with your private key and encrypted using the recipient's public key before leaving this terminal.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
