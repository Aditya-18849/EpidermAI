import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Calendar, Activity, 
  TrendingUp, Clock, ChevronDown, 
  Flame, Info, Search
} from 'lucide-react';
import { getHistory } from '../utils/storage';
import { t } from '../data/languages';

// --- Helper: Generate Trend Data ---
const getTrendData = (history, filter) => {
  // Mock data generation for visualization purposes
  // In a real app, you'd map timestamps to values
  if (!history.length) return [];
  const relevant = filter === 'All' ? history : history.filter(h => h.disease === filter);
  return relevant.slice(0, 10).map(h => ({
    val: h.confidence,
    date: new Date(h.timestamp)
  })).reverse();
};

export default function SkinProgressTracker({ language, onBack }) {
  const [activeFilter, setActiveFilter] = useState('All'); 
  const [expandedId, setExpandedId] = useState(null);
  const history = getHistory();

  // --- Statistics Memo ---
  const stats = useMemo(() => {
    if (!history.length) return null;
    const conditions = {};
    let healthyCount = 0;
    history.forEach(entry => {
      const c = entry.disease || 'Unknown';
      conditions[c] = (conditions[c] || 0) + 1;
      if (c === 'None detected') healthyCount++;
    });
    return {
      total: history.length,
      healthyPercentage: Math.round((healthyCount / history.length) * 100),
      conditions
    };
  }, [history]);

  const uniqueConditions = useMemo(() => ['All', ...new Set(history.map(h => h.disease))], [history]);
  
  // Filter Logic
  const filteredHistory = useMemo(() => {
    return activeFilter === 'All' 
      ? history 
      : history.filter(entry => entry.disease === activeFilter);
  }, [history, activeFilter]);

  const trendData = useMemo(() => getTrendData(history, activeFilter), [history, activeFilter]);

  // --- Render Helpers ---
  const getSeverityColor = (disease) => {
    if (disease === 'None detected') return { text: 'text-emerald-400', bg: 'bg-emerald-500', border: 'border-emerald-500/20', light: 'bg-emerald-500/10' };
    if (['Acne', 'Rosacea'].includes(disease)) return { text: 'text-amber-400', bg: 'bg-amber-500', border: 'border-amber-500/20', light: 'bg-amber-500/10' };
    return { text: 'text-red-400', bg: 'bg-red-500', border: 'border-red-500/20', light: 'bg-red-500/10' };
  };

  const formatDate = (iso) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(iso));

  if (history.length === 0) return <EmptyState onBack={onBack} language={language} />;

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen pb-20 bg-slate-950">
      
      {/* --- Sticky Header --- */}
      <div className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-lg font-bold text-slate-100">{t('skinProgressTracker', language)}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar size={10} />
                <span>Last 30 Days</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 rounded-full border border-slate-800">
             <Flame size={14} className="text-orange-500" />
             <span className="text-xs font-bold text-slate-200">3 Day Streak</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-8">
        
        {/* --- 1. Interactive Trend Graph --- */}
        <div className="bg-slate-900/50 rounded-3xl p-6 border border-slate-800 relative overflow-hidden group">
           <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Confidence Trend</p>
                 <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
                   {activeFilter} <ChevronDown size={16} className="text-slate-600" />
                 </h3>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold ${activeFilter === 'None detected' ? 'text-emerald-400 bg-emerald-500/10' : 'text-indigo-400 bg-indigo-500/10'}`}>
                {trendData.length} Data Points
              </div>
           </div>

           {/* Simple SVG Chart */}
           <div className="h-32 w-full flex items-end gap-2 relative z-10">
              {trendData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end group/bar relative">
                   <div 
                      className={`w-full rounded-t-sm transition-all duration-500 ${d.val > 80 ? 'bg-emerald-500' : 'bg-indigo-500'} opacity-50 group-hover/bar:opacity-100`}
                      style={{ height: `${d.val}%` }}
                   ></div>
                   {/* Tooltip */}
                   <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                      {d.val}% • {formatDate(d.date)}
                   </div>
                </div>
              ))}
           </div>

           {/* Background Grid */}
           <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        </div>

        {/* --- 2. Condition Filter Pills --- */}
        <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
          {uniqueConditions.map(condition => (
            <button
              key={condition}
              onClick={() => setActiveFilter(condition)}
              className={`
                px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border
                ${activeFilter === condition 
                  ? 'bg-slate-100 text-slate-900 border-white shadow-lg shadow-white/10' 
                  : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:border-slate-700'}
              `}
            >
              {condition}
            </button>
          ))}
        </div>

        {/* --- 3. Timeline Feed --- */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest pl-2">
            <Clock size={12} /> Recent History
          </div>
          
          <div className="relative border-l-2 border-slate-800 ml-4 space-y-6 pb-4">
            {filteredHistory.map((entry) => {
              const theme = getSeverityColor(entry.disease);
              const isExpanded = expandedId === entry.id;

              return (
                <div key={entry.id} className="relative pl-8">
                  {/* Timeline Node */}
                  <div className={`
                    absolute -left-[9px] top-4 w-4 h-4 rounded-full border-2 border-slate-950
                    ${theme.bg} shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10
                  `}></div>

                  {/* Card */}
                  <div 
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    className={`
                      group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer
                      ${isExpanded ? 'bg-slate-900 border-slate-700 ring-1 ring-slate-700' : 'bg-slate-900/30 border-slate-800/50 hover:bg-slate-900 hover:border-slate-700'}
                    `}
                  >
                    <div className="p-4 flex justify-between items-start">
                       <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme.light} ${theme.text}`}>
                             <Activity size={18} />
                          </div>
                          <div>
                             <h4 className={`text-sm font-bold text-slate-200`}>{entry.disease}</h4>
                             <p className="text-xs text-slate-500 mt-0.5">{formatDate(entry.timestamp)} • {new Date(entry.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className="text-sm font-bold text-slate-200">{entry.confidence}%</div>
                          <div className="text-[10px] text-slate-500 uppercase">Confidence</div>
                       </div>
                    </div>

                    {/* Expandable Details */}
                    <div className={`
                      bg-slate-950/50 border-t border-slate-800/50 overflow-hidden transition-all duration-300 ease-in-out
                      ${isExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
                    `}>
                       <div className="p-4 grid grid-cols-2 gap-4">
                          <div>
                             <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Skin Type</p>
                             <p className="text-sm text-slate-300">{entry.skinType || 'Combination'}</p>
                          </div>
                          <div>
                             <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Action</p>
                             <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                               View Full Report <ArrowLeft size={10} className="rotate-180" />
                             </button>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

// --- Empty State Component ---
const EmptyState = ({ onBack, language }) => (
  <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-slate-950">
    <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-2xl border border-slate-800 relative">
      <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-xl animate-pulse"></div>
      <Search size={40} className="text-slate-600" />
    </div>
    <h3 className="text-2xl font-bold text-slate-200 mb-2">{t('noAnalysisHistory', language)}</h3>
    <p className="text-slate-500 max-w-xs mb-8 leading-relaxed">
      Your journey to better skin health starts with your first scan. Track trends, identify triggers, and monitor progress.
    </p>
    <button 
      onClick={onBack} 
      className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-2xl font-bold shadow-xl shadow-indigo-900/20 transition-all transform hover:scale-105"
    >
      Start Analysis
    </button>
  </div>
);