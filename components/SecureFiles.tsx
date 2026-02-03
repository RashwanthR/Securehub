
import React, { useState } from 'react';
import { User, ProjectFile, EncryptionAlgorithm } from '../types';
import { ICONS } from '../constants';

interface SecureFilesProps {
  user: User;
  notify: (msg: string) => void;
}

const MOCK_FILES: ProjectFile[] = [
  { id: 'f1', name: 'Product_Architecture_v2.pdf', type: 'PDF', size: '4.2 MB', uploadedBy: 'Sarah PM', timestamp: '2h ago', encryption: EncryptionAlgorithm.AES_256, hash: 'ae34...90fb' },
  { id: 'f2', name: 'Database_Schema.sql', type: 'SQL', size: '156 KB', uploadedBy: 'Mike Dev', timestamp: '5h ago', encryption: EncryptionAlgorithm.ASCON_128, hash: 'f921...bc21' },
  { id: 'f3', name: 'Contract_Signed_Final.docx', type: 'DOCX', size: '1.1 MB', uploadedBy: 'Client Hub', timestamp: '1d ago', encryption: EncryptionAlgorithm.AES_256, hash: 'd901...33aa' }
];

const SecureFiles: React.FC<SecureFilesProps> = ({ user, notify }) => {
  const [files, setFiles] = useState<ProjectFile[]>(MOCK_FILES);
  const [selectedAlgo, setSelectedAlgo] = useState<EncryptionAlgorithm>(EncryptionAlgorithm.AES_256);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => {
        const newFile: ProjectFile = {
          id: `f${Date.now()}`,
          name: file.name,
          type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
          size: `${(file.size / 1024).toFixed(1)} KB`,
          uploadedBy: user.name,
          timestamp: 'Just now',
          encryption: selectedAlgo,
          hash: Math.random().toString(36).substring(7) + '...' + Math.random().toString(36).substring(7)
        };
        setFiles([newFile, ...files]);
        setIsUploading(false);
        notify(`${file.name} encrypted with ${selectedAlgo} and uploaded.`);
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Secure Vault</h1>
          <p className="text-slate-500">Select encryption protocol before uploading sensitive files.</p>
        </div>

        <div className="flex items-center space-x-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <label className="text-xs font-bold text-slate-400 px-2 uppercase tracking-tight">Active Crypto</label>
          <select 
            className="bg-slate-50 border-none text-sm font-semibold text-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value as EncryptionAlgorithm)}
          >
            <option value={EncryptionAlgorithm.AES_256}>AES-256 (High Perf)</option>
            <option value={EncryptionAlgorithm.ASCON_128}>ASCON-128 (L-Weight)</option>
          </select>
          
          <label className="relative cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2">
            <ICONS.File />
            <span>{isUploading ? 'Encrypting...' : 'Upload'}</span>
            <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
          </label>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
              <th className="px-6 py-4">File Name</th>
              <th className="px-6 py-4">Enc Protocol</th>
              <th className="px-6 py-4">Uploaded By</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4 text-right">Integrity Hash</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {files.map((file) => (
              <tr key={file.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 group-hover:text-indigo-600 transition-colors">
                      <ICONS.File />
                    </div>
                    <span className="font-semibold text-slate-700 text-sm">{file.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    file.encryption === EncryptionAlgorithm.ASCON_128 
                      ? 'bg-amber-50 text-amber-700' 
                      : 'bg-indigo-50 text-indigo-700'
                  }`}>
                    {file.encryption}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-600">{file.uploadedBy}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">{file.timestamp}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                  {file.size}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <code className="text-xs text-slate-400 font-mono bg-slate-100 px-2 py-1 rounded">{file.hash}</code>
                    <button className="text-slate-300 hover:text-indigo-600 transition-colors p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SecureFiles;
