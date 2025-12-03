import React, { useState } from 'react';
import { 
  FileText, Database, Download, FileJson, 
  ShieldCheck, Activity, CalendarClock, CheckCircle2, 
  Loader2, AlertCircle 
} from 'lucide-react';
import { getHistory } from '../utils/storage';
import { t } from '../data/languages';

export default function ExportReport({ language }) {
  const [exportingType, setExportingType] = useState(null); // 'text' | 'json' | null
  const history = getHistory();

  // --- Logic remains similar, but cleaner ---
  const generateReportContent = () => {
    const healthyCount = history.filter(a => a.disease === 'None detected').length;
    const healthScore = history.length > 0 ? Math.round((healthyCount / history.length) * 100) : 0;
    
    // Improved formatting for the text file
    return `
EPIDERMAI - DERMATOLOGICAL HEALTH RECORD
================================================
Generated: ${new Date().toLocaleString()}
User ID: [Local Session]

1. EXECUTIVE SUMMARY
------------------------------------------------
Total Scans:    ${history.length}
Health Score:   ${healthScore}%
Date Range:     ${new Date(history[history.length - 1]?.timestamp || Date.now()).toLocaleDateString()} - Present

2. RECENT ACTIVITY LOG (Last 10)
------------------------------------------------
${history.slice(0, 10).map((entry, idx) => `
[${new Date(entry.timestamp).toLocaleDateString()} ${new Date(entry.timestamp).toLocaleTimeString()}]
Condition:  ${entry.disease.toUpperCase()}
Severity:   ${entry.confidence}% Confidence
Skin Type:  ${entry.skinType}
`).join('')}

3. AUTOMATED RECOMMENDATIONS
------------------------------------------------
[ ] Maintain consistent skincare routine.
[ ] Bring this log to your next dermatologist visit.
[ ] Monitor any "Concern" level entries for changes.

DISCLAIMER: This report is AI-generated for reference only.
It does not constitute a medical diagnosis.
================================================
    `;
  };

  const handleExport = (type) => {
    setExportingType(type);
    
    // Simulate processing time for better UX feel
    setTimeout(() => {
      let content, mimeType, extension, filename;

      if (type === 'text') {
        content = generateReportContent();
        mimeType = 'text/plain';
        extension = 'txt';
        filename = `EpidermAI-Clinical-Report-${Date.now()}`;
      } else {
        const report = {
          meta: { generated: new Date().toISOString(), version: '1.0' },
          stats: { total: history.length },
          data: history
        };
        content = JSON.stringify(report, null, 2);
        mimeType = 'application/json';
        extension = 'json';
        filename = `EpidermAI-Data-Backup-${Date.now()}`;
      }

      const blob = new Blob([content], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filename}.${extension}`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setExportingType(null);
    }, 800);
  };

  // --- Empty State ---
  if (history.length === 0) {
    return (
      <div className="w-full bg-slate-900/50 border border-slate-800 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-500">
          <FileText size={32} />
        </div>
        <h3 className="text-lg font-semibold text-slate-300">No Records Found</h3>
        <p className="text-sm text-slate-500 max-w-xs mt-2">
          Your analysis history is empty. Perform a scan to generate your first medical report.
        </p>
      </div>
    );
  }

  // Calculate quick stats for the dashboard view
  const healthyCount = history.filter(a => a.disease === 'None detected').length;
  const healthScore = Math.round((healthyCount / history.length) * 100);

  return (
    <div className="w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      
      {/* --- Header Section --- */}
      <div className="p-6 border-b border-slate-800 bg-slate-900/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400 border border-indigo-500/20">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Medical Reports</h3>
              <p className="text-xs text-slate-400">Export your data for professional consultation</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="text-[10px] font-medium text-emerald-300 uppercase tracking-wide">Secure Local Data</span>
          </div>
        </div>
      </div>

      {/* --- Quick Stats Overview --- */}
      <div className="grid grid-cols-3 divide-x divide-slate-800 bg-slate-900/30">
        <div className="p-4 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
          <span className="text-xs text-slate-500 font-medium uppercase mb-1">Total Scans</span>
          <span className="text-xl font-bold text-slate-200">{history.length}</span>
        </div>
        <div className="p-4 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
          <span className="text-xs text-slate-500 font-medium uppercase mb-1">Health Score</span>
          <span className={`text-xl font-bold ${healthScore > 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {healthScore}%
          </span>
        </div>
        <div className="p-4 flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
          <span className="text-xs text-slate-500 font-medium uppercase mb-1">Last Scan</span>
          <span className="text-sm font-semibold text-slate-300">
            {new Date(history[0]?.timestamp || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* --- Export Actions --- */}
      <div className="p-6 grid gap-4">
        
        {/* Option 1: Doctor Report (TXT) */}
        <button
          onClick={() => handleExport('text')}
          disabled={exportingType !== null}
          className="group relative flex items-center p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:bg-slate-800 transition-all hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 text-left"
        >
          <div className="p-3 bg-slate-900 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition-colors">
            {exportingType === 'text' ? <Loader2 size={24} className="animate-spin" /> : <FileText size={24} />}
          </div>
          <div className="ml-4 flex-1">
            <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white">Clinical Summary Report</h4>
            <p className="text-xs text-slate-500 mt-0.5 group-hover:text-slate-400">Readable format. Best for showing to your doctor.</p>
          </div>
          <div className="p-2 text-slate-600 group-hover:text-indigo-400 transition-colors">
            <Download size={20} />
          </div>
        </button>

        {/* Option 2: Raw Data (JSON) */}
        <button
          onClick={() => handleExport('json')}
          disabled={exportingType !== null}
          className="group relative flex items-center p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:bg-slate-800 transition-all hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 text-left"
        >
          <div className="p-3 bg-slate-900 rounded-lg text-emerald-400 group-hover:text-emerald-300 transition-colors">
            {exportingType === 'json' ? <Loader2 size={24} className="animate-spin" /> : <Database size={24} />}
          </div>
          <div className="ml-4 flex-1">
            <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white">Full Data Backup (JSON)</h4>
            <p className="text-xs text-slate-500 mt-0.5 group-hover:text-slate-400">Raw machine code. Best for developers or app migration.</p>
          </div>
          <div className="p-2 text-slate-600 group-hover:text-emerald-400 transition-colors">
            <FileJson size={20} />
          </div>
        </button>

      </div>

      {/* --- Footer Disclaimer --- */}
      <div className="px-6 pb-6 pt-0">
        <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
          <AlertCircle size={14} className="text-blue-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-blue-300/80 leading-relaxed">
            <strong>Privacy Note:</strong> This report is generated instantly within your browser. 
            No medical data is uploaded to external servers during this process.
          </p>
        </div>
      </div>
    </div>
  );
}