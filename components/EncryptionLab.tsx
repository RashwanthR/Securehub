
import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';
import { explainEncryption } from '../services/geminiService';
import SteganographyLab from './SteganographyLab';

const EncryptionLab: React.FC = () => {
  const [activeProto, setActiveProto] = useState<'AES-256' | 'ASCON-128'>('AES-256');
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchExplanation();
  }, [activeProto]);

  const fetchExplanation = async () => {
    setIsLoading(true);
    const text = await explainEncryption(activeProto);
    setExplanation(text || 'Information unavailable.');
    setIsLoading(false);
  };

  const [tab, setTab] = useState<'info' | 'benchmark' | 'steganography'>('info');
  const [benchmarking, setBenchmarking] = useState(false);
  const [metrics, setMetrics] = useState({
    throughput: 0,
    cpu: 0,
    progress: 0
  });

  const runBenchmark = () => {
    setBenchmarking(true);
    setMetrics({ throughput: 0, cpu: 0, progress: 0 });

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;

      // Simulate disparate performance characteristics
      // AES: Fast throughput, higher CPU
      // ASCON: Slower throughput, tiny CPU
      const isAes = activeProto === 'AES-256';
      const targetThroughput = isAes ? 4800 : 1200; // MB/s
      const targetCpu = isAes ? 45 : 12; // %

      // Add some random jitter
      const currentThroughput = Math.min(targetThroughput, (progress / 10) * targetThroughput + (Math.random() * 200 - 100));
      const currentCpu = Math.min(targetCpu, (progress / 20) * targetCpu + (Math.random() * 5));

      setMetrics({
        throughput: Math.floor(currentThroughput),
        cpu: Math.floor(currentCpu),
        progress
      });

      if (progress >= 100) {
        clearInterval(interval);
        setBenchmarking(false);
        setMetrics(prev => ({ ...prev, progress: 100 }));
      }
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Security Research Lab</h1>
        <p className="text-slate-500 max-w-lg mx-auto">Understanding the cryptographic foundations of our secure communication infrastructure.</p>
      </div>

      <div className="flex justify-center space-x-4 bg-slate-100 p-1.5 rounded-2xl w-fit mx-auto mb-8">
        <button
          onClick={() => setTab('info')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'info' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
        >
          Technical Brief
        </button>
        <button
          onClick={() => setTab('benchmark')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'benchmark' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
        >
          Performance Benchmarks
        </button>
        <button
          onClick={() => setTab('steganography')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'steganography' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
        >
          Steganography Studio
        </button>
      </div>

      {tab !== 'steganography' && tab !== 'benchmark' && (
        <div className="flex justify-center space-x-4">
          {['AES-256', 'ASCON-128'].map((proto) => (
            <button
              key={proto}
              onClick={() => { setActiveProto(proto as any); setMetrics({ throughput: 0, cpu: 0, progress: 0 }); }}
              className={`px-8 py-3 rounded-2xl font-bold transition-all ${activeProto === proto
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2'
                : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-300'
                }`}
            >
              {proto}
            </button>
          ))}
        </div>
      )}

      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Tech Details */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <ICONS.Cpu />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Technical Brief</h3>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-4 bg-slate-50 rounded-full w-full animate-pulse"></div>
                  <div className="h-4 bg-slate-50 rounded-full w-5/6 animate-pulse"></div>
                  <div className="h-32 bg-slate-50 rounded-2xl w-full animate-pulse"></div>
                </div>
              ) : (
                <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed space-y-4">
                  <p className="whitespace-pre-wrap">{explanation}</p>
                </div>
              )}
            </div>
            <div className="p-8 bg-slate-50/50 flex justify-between items-center">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">NIST Compliance</p>
                <p className="text-xs font-bold text-slate-700">Level 4 Standard</p>
              </div>
              <button className="text-indigo-600 text-xs font-bold flex items-center hover:underline">
                View Whitepaper <span className="ml-1">→</span>
              </button>
            </div>
          </div>

          {/* Live Simulation Visualizer */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>

            <h3 className="text-xl font-bold mb-8 relative flex items-center">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Bitstream Simulation
            </h3>

            <div className="space-y-6 relative">
              <div className="bg-black/40 rounded-2xl p-4 border border-white/5 mono text-[10px] h-48 overflow-hidden">
                <div className="text-indigo-400 mb-2">// INIT {activeProto} HANDSHAKE...</div>
                <div className="grid grid-cols-8 gap-1 opacity-60">
                  {Array.from({ length: 128 }).map((_, i) => (
                    <span key={i} className={`transition-all duration-1000 ${Math.random() > 0.5 ? 'text-white' : 'text-slate-800'}`}>
                      {Math.round(Math.random())}
                    </span>
                  ))}
                </div>
                <div className="mt-4 text-emerald-400">// ROUNDS: {activeProto === 'AES-256' ? '14' : '12'} COMPLETED</div>
                <div className="text-emerald-400">// MAC: VALIDATED</div>
                <div className="text-amber-400">// STREAMING ENCRYPTED DATA...</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Key Size</p>
                  <p className="text-lg font-mono font-bold text-indigo-300">
                    {activeProto === 'AES-256' ? '256 bit' : '128 bit'}
                  </p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Lightweight</p>
                  <p className="text-lg font-mono font-bold text-indigo-300">
                    {activeProto === 'AES-256' ? 'No' : 'Yes (AEAD)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'benchmark' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Performance Benchmarks</h3>
              <p className="text-slate-500 text-sm">Simulated cryptographic workload analysis</p>
            </div>
            <button
              onClick={runBenchmark}
              disabled={benchmarking}
              className={`px-6 py-2 rounded-xl text-white font-bold text-sm shadow-lg transition-all ${benchmarking ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-300'
                }`}
            >
              {benchmarking ? 'Running Tests...' : 'Run Benchmark'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Chart Area */}
            <div className="space-y-8">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>Throughput Speed</span>
                  <span>{metrics.throughput} MB/s</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300 ease-out"
                    style={{ width: `${(metrics.throughput / 5000) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 text-right">Target: 5GB/s</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>CPU Resource Usage</span>
                  <span>{metrics.cpu}%</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ease-out ${metrics.cpu > 40 ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                    style={{ width: `${metrics.cpu}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-400 text-right">Single Core Load</p>
              </div>
            </div>

            {/* Insights */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                <ICONS.Activity className="w-5 h-5 mr-2 text-indigo-500" />
                Analysis Results
              </h4>
              {metrics.progress > 0 ? (
                <ul className="space-y-3">
                  <li className="flex items-start text-sm text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 mr-2 flex-shrink-0"></span>
                    {activeProto === 'AES-256' ? (
                      <span>
                        <strong>High Throughput:</strong> AES-256 benefits significantly from hardware acceleration (AES-NI), making it ideal for high-bandwidth server communications.
                      </span>
                    ) : (
                      <span>
                        <strong>Resource Efficient:</strong> ASCON-128 is designed for constrained environments (IoT), consuming minimal CPU cycles while maintaining security.
                      </span>
                    )}
                  </li>
                  <li className="flex items-start text-sm text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 mr-2 flex-shrink-0"></span>
                    {activeProto === 'AES-256' ? (
                      <span>
                        <strong>Resource Heavy:</strong> Requires more processing power, which may impact battery life on mobile devices compared to lightweight ciphers.
                      </span>
                    ) : (
                      <span>
                        <strong>Balanced Speed:</strong> While slower than hardware-accelerated AES, it provides sufficient throughput for most edge device applications.
                      </span>
                    )}
                  </li>
                </ul>
              ) : (
                <p className="text-slate-400 text-sm italic">Run the benchmark to see analysis...</p>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'steganography' && <SteganographyLab />}
    </div>
  );
};

export default EncryptionLab;
