
'use client';

import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (newFile: File) => {
    setFile(newFile);
    setResult(null);
    setError(null);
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
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Document Information Extractor
          </h1>
          <p className="text-sm text-slate-500">
            Upload visa or ticket documents to extract information
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Left Column: Upload */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col h-full hover:shadow-md transition-shadow duration-300">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              Upload Document
            </h2>
            <div className="flex-grow flex flex-col">
              <FileUpload
                file={file}
                loading={loading}
                onFileChange={handleFileChange}
                onUpload={handleSubmit}
              />
            </div>
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700 text-xs">
                <AlertCircle className="h-4 w-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col h-full min-h-[350px] hover:shadow-md transition-shadow duration-300">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Extracted Information
            </h2>
            <div className="flex-grow">
              <ResultDisplay result={result} loading={loading} />
            </div>
          </div>
        </div>

        {/* Bottom Section: Instructions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-slate-800 mb-3">How it works:</h3>
          <ul className="space-y-2 text-xs text-slate-500">
            <li className="flex items-start">
              <span className="mr-2 text-indigo-400 font-bold">1.</span>
              Upload a visa or ticket document (PDF or image format)
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-indigo-400 font-bold">2.</span>
              Click "Extract Information" to process the document using AI
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-indigo-400 font-bold">3.</span>
              View the extracted information displayed in structured format
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-indigo-400 font-bold">4.</span>
              The system automatically detects document type and extracts relevant fields
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
