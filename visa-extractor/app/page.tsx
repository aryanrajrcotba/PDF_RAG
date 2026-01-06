
'use client';

import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process file');
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-indigo-500 selection:text-white">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 sm:text-5xl mb-2">
            Visa & Ticket Extractor
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Powered by Gemini AI. Upload your travel documents for instant analysis.
          </p>
        </div>

        <div className="backdrop-blur-xl bg-slate-800/40 border border-slate-700/50 rounded-3xl shadow-2xl p-8 transition-all hover:bg-slate-800/50">
          <div
            className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${file ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-600 hover:border-indigo-400 hover:bg-slate-700/30'
              }`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <input
              id="file-upload"
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/*,.pdf"
            />

            {file ? (
              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                <FileText className="h-16 w-16 text-indigo-400 mb-4" />
                <p className="text-lg font-medium text-slate-200">{file.name}</p>
                <p className="text-sm text-slate-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <p className="text-xs text-indigo-300 mt-2">Click or drag to replace</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <Upload className="h-16 w-16 text-slate-400 mb-4" />
                <p className="text-lg font-medium text-slate-300">
                  Drag & Drop or Click to Upload
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Supports Images (PNG, JPG) and PDF
                </p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={handleSubmit}
              disabled={!file || loading}
              className={`w-full flex justify-center py-4 px-6 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white transition-all duration-200 ${!file || loading
                  ? 'bg-slate-700 cursor-not-allowed opacity-50'
                  : 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
                }`}
            >
              {loading ? (
                <span className="flex items-center">
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Extracting Details...
                </span>
              ) : (
                'Extract Details'
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-start text-red-200 animate-in fade-in slide-in-from-bottom-2">
              <AlertCircle className="h-5 w-5 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {result && (
          <div className="backdrop-blur-xl bg-slate-800/40 border border-slate-700/50 rounded-3xl shadow-2xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
              <h2 className="text-2xl font-bold flex items-center text-white">
                <CheckCircle className="h-6 w-6 text-green-400 mr-2" />
                Extraction Results
              </h2>
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${result.documentType === 'Visa' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                  result.documentType === 'Ticket' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
                    'bg-slate-700 text-slate-300'
                }`}>
                {result.documentType || 'Unknown Document'}
              </span>
            </div>

            {result.summary && (
              <div className="mb-6 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                <p className="text-slate-300 italic">"{result.summary}"</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.details && Object.entries(result.details).map(([key, value]) => (
                <div key={key} className="bg-slate-700/30 p-4 rounded-xl border border-slate-700/30 hover:bg-slate-700/50 transition-colors">
                  <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </dt>
                  <dd className="text-lg text-slate-100 font-medium break-words">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Raw JSON</h3>
              <div className="bg-slate-950 rounded-xl p-4 overflow-x-auto border border-slate-800 shadow-inner">
                <pre className="text-xs text-indigo-300 font-mono">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
