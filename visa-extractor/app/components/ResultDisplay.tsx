
'use client';

import { CheckCircle, Calendar, User, Hash, Globe, Plane, CreditCard, FileText } from 'lucide-react';

interface ResultDisplayProps {
    result: any;
    loading: boolean;
}

export default function ResultDisplay({ result, loading }: ResultDisplayProps) {

    // Empty State
    if (!result) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 min-h-[250px] opacity-70">
                {loading ? (
                    <div className="flex flex-col items-center animate-pulse w-full max-w-[200px]">
                        <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
                        <div className="h-3 w-full bg-slate-100 rounded mb-2"></div>
                        <div className="h-3 w-2/3 bg-slate-100 rounded"></div>
                    </div>
                ) : (
                    <>
                        <FileText className="h-12 w-12 mb-3 text-slate-300" />
                        <p className="text-base font-medium text-slate-500">No data</p>
                        <p className="text-xs">Process a document to see results</p>
                    </>
                )}
            </div>
        );
    }

    // Helper to choose icon based on key
    const getIcon = (key: string) => {
        const k = key.toLowerCase();
        if (k.includes('date') || k.includes('valid') || k.includes('expiry')) return <Calendar className="h-3.5 w-3.5 text-cyan-600" />;
        if (k.includes('name') || k.includes('passenger')) return <User className="h-3.5 w-3.5 text-indigo-600" />;
        if (k.includes('number') || k.includes('id') || k.includes('pnr')) return <Hash className="h-3.5 w-3.5 text-emerald-600" />;
        if (k.includes('country') || k.includes('place') || k.includes('origin') || k.includes('destination')) return <Globe className="h-3.5 w-3.5 text-blue-600" />;
        if (k.includes('flight') || k.includes('airline')) return <Plane className="h-3.5 w-3.5 text-sky-600" />;
        if (k.includes('visa') || k.includes('ticket')) return <CreditCard className="h-3.5 w-3.5 text-purple-600" />;
        return <FileText className="h-3.5 w-3.5 text-slate-500" />;
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3 flex-shrink-0">
                <h2 className="text-sm font-bold flex items-center text-slate-800 uppercase tracking-wide">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Results Found
                </h2>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${result.documentType === 'Visa' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                    result.documentType === 'Ticket' ? 'bg-cyan-50 text-cyan-700 border-cyan-200' :
                        'bg-slate-50 text-slate-600 border-slate-200'
                    }`}>
                    {result.documentType || 'Unknown'}
                </span>
            </div>

            {result.summary && (
                <div className="mb-4 bg-slate-50 p-3 rounded-md border border-slate-100 flex-shrink-0">
                    <p className="text-slate-600 italic text-xs leading-relaxed">"{result.summary}"</p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-2 overflow-y-auto pr-1 custom-scrollbar flex-grow content-start">
                {result.details && Object.entries(result.details).map(([key, value]) => (
                    <div key={key} className="flex items-center p-2 rounded-md border border-slate-100 hover:bg-slate-50 transition-colors group">
                        <div className="mr-3 text-slate-400 group-hover:text-indigo-500 transition-colors flex-shrink-0">
                            {getIcon(key)}
                        </div>
                        <div className="flex-1 min-w-0 flex justify-between items-center gap-3">
                            <dt className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                            </dt>
                            <dd className="text-xs font-semibold text-slate-800 text-right truncate max-w-[65%]">
                                {String(value)}
                            </dd>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex-shrink-0">
                <details className="group">
                    <summary className="flex items-center cursor-pointer text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">
                        <span>Raw JSON</span>
                    </summary>
                    <div className="mt-2 bg-slate-900 rounded-md p-3 overflow-x-auto">
                        <pre className="text-[10px] text-indigo-300 font-mono leading-tight">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                    </div>
                </details>
            </div>
        </div>
    );
}
