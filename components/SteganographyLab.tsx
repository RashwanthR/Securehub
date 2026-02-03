import React, { useState, useRef } from 'react';
import { ICONS } from '../constants';
import { steganographyService } from '../services/steganographyService';

const SteganographyLab: React.FC = () => {
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [message, setMessage] = useState('');
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [decodedMessage, setDecodedMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResultImage(null);
            setDecodedMessage(null);
            setError(null);
        }
    };

    const handleEncode = async () => {
        if (!selectedFile || !message) return;
        setIsLoading(true);
        setError(null);
        try {
            const result = await steganographyService.encode(selectedFile, message);
            setResultImage(result);
        } catch (err) {
            setError(String(err));
        }
        setIsLoading(false);
    };

    const handleDecode = async () => {
        if (!selectedFile) return;
        setIsLoading(true);
        setError(null);
        try {
            const result = await steganographyService.decode(selectedFile);
            setDecodedMessage(result || 'No hidden message found.');
        } catch (err) {
            setError(String(err));
        }
        setIsLoading(false);
    };

    const handleDownload = () => {
        if (resultImage) {
            const link = document.createElement('a');
            link.href = resultImage;
            link.download = `steg_encoded_${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Sidebar Controls */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-100 flex space-x-2">
                        <button
                            onClick={() => { setMode('encode'); setSelectedFile(null); setPreviewUrl(null); }}
                            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center space-x-2 ${mode === 'encode' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-slate-50'
                                }`}
                        >
                            <ICONS.EyeOff />
                            <span>Hide</span>
                        </button>
                        <button
                            onClick={() => { setMode('decode'); setSelectedFile(null); setPreviewUrl(null); }}
                            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center space-x-2 ${mode === 'decode' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-500 hover:bg-slate-50'
                                }`}
                        >
                            <ICONS.Eye />
                            <span>Reveal</span>
                        </button>
                    </div>

                    <div className="bg-slate-900 rounded-2xl p-6 text-white text-sm leading-relaxed opacity-90">
                        <h4 className="font-bold mb-2 text-indigo-400">How it works (LSB)</h4>
                        <p className="text-slate-300">
                            Least Significant Bit steganography replaces the last bit of pixel color data with message bits. The change is so subtle (1/255th color difference) that the human eye cannot detect it.
                        </p>
                    </div>
                </div>

                {/* Main Workspace */}
                <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-slate-100">

                    <div
                        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${previewUrl ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                            }`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/png, image/jpeg"
                            onChange={handleFileSelect}
                        />

                        {previewUrl ? (
                            <div className="relative group">
                                <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                                    <p className="text-white font-bold">Click to change image</p>
                                </div>
                            </div>
                        ) : (
                            <div className="py-12 space-y-4">
                                <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto">
                                    <ICONS.Image />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-700">Drop image here or click to upload</p>
                                    <p className="text-sm text-slate-400 mt-1">Supports PNG, JPEG</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input/Output Area */}
                    <div className="mt-8 space-y-6">
                        {error && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                                {error}
                            </div>
                        )}

                        {mode === 'encode' && (
                            <>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Secret Message</label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none h-32"
                                        placeholder="Enter the confidential text to hide..."
                                    ></textarea>
                                </div>

                                {resultImage ? (
                                    <div className="bg-emerald-50 rounded-xl p-6 text-center border border-emerald-100">
                                        <p className="text-emerald-800 font-bold mb-4">Encryption Complete!</p>
                                        <button
                                            onClick={handleDownload}
                                            className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all"
                                        >
                                            Download Encoded Image
                                        </button>
                                        <p className="text-xs text-emerald-600 mt-4">Share this image. It contains your secret message.</p>
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleEncode}
                                        disabled={!selectedFile || !message || isLoading}
                                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${!selectedFile || !message
                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                : 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 hover:scale-[1.02]'
                                            }`}
                                    >
                                        {isLoading ? 'Encoding...' : 'Embed Secret Message'}
                                    </button>
                                )}
                            </>
                        )}

                        {mode === 'decode' && (
                            <>
                                {decodedMessage !== null ? (
                                    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Decrypted Payload</p>
                                        <p className="text-emerald-400 font-mono text-lg break-all">{decodedMessage}</p>
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleDecode}
                                        disabled={!selectedFile || isLoading}
                                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${!selectedFile
                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                : 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 hover:scale-[1.02]'
                                            }`}
                                    >
                                        {isLoading ? 'Decoding...' : 'Scan for Hidden Data'}
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SteganographyLab;
