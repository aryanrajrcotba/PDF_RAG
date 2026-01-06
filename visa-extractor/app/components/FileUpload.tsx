
'use client';

import { Upload, FileText, Loader2, ScanLine } from 'lucide-react';
import React from 'react';

interface FileUploadProps {
    file: File | null;
    loading: boolean;
    onFileChange: (file: File) => void;
    onUpload: () => void;
}

export default function FileUpload({ file, loading, onFileChange, onUpload }: FileUploadProps) {

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onFileChange(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileChange(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div
                className={`flex-grow relative border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 min-h-[160px] ${file
                        ? 'border-indigo-400 bg-indigo-50/50'
                        : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
                    }`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => !loading && document.getElementById('file-upload')?.click()}
            >
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleChange}
                    accept="image/*,.pdf"
                    disabled={loading}
                />

                {file ? (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-200">
                        <FileText className="h-10 w-10 mb-2 text-indigo-500" />
                        <p className="text-sm font-semibold text-slate-700 truncate max-w-[200px]">{file.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wide mt-0.5">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        {!loading && <p className="text-xs text-indigo-500 mt-3 font-medium hover:underline">Click to replace</p>}
                    </div>
                ) : (
                    <div className="flex flex-col items-center">
                        <div className="p-3 bg-slate-100 rounded-full mb-3 group-hover:bg-indigo-50 transition-colors">
                            <Upload className="h-6 w-6 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                        </div>
                        <p className="text-sm font-medium text-slate-700">
                            Click or drag to upload
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                            PDF, PNG, JPG (Max 10MB)
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-5">
                <button
                    onClick={onUpload}
                    disabled={!file || loading}
                    className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg text-sm font-semibold shadow-sm transition-all duration-200 ${!file || loading
                            ? 'bg-slate-400 cursor-not-allowed text-white'
                            : 'bg-slate-800 hover:bg-slate-900 text-white active:scale-[0.98] shadow-md hover:shadow-lg'
                        }`}
                >
                    {loading ? (
                        <span className="flex items-center">
                            <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                            Processing...
                        </span>
                    ) : (
                        <div className="flex items-center">
                            <FileText className="w-4 h-4 mr-2" />
                            Extract Information
                        </div>
                    )}
                </button>
            </div>
        </div>
    );
}
