import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Calendar, Filter, Activity, 
  CheckCircle2, AlertTriangle, TrendingUp, Clock, LayoutGrid 
} from 'lucide-react';
import { getHistory } from '../utils/storage';
import { t } from '../data/languages';

export default function SkinProgressTracker({ language, onBack }) {
  const [activeFilter, setActiveFilter] = useState('All'); // 'All' | 'Acne' | 'Eczema' etc.
  const history = getHistory();

  // --- Data Processing ---
  const stats = useMemo(() => {
    if (!history.length) return null;

    const conditions = {};
    let healthyCount = 0;

    history.forEach(entry => {
      const c = entry.disease || 'Unknown';
      conditions[c] = (conditions[c] || 0) + 1;
      if (c === 'None detected') healthyCount++;
    });

    const mostFrequent = Object.entries(conditions).sort((a, b) => b[1] - a[1])[0];
    const healthyPercentage = Math.round((healthyCount / history.length) * 100);

    return {
      total: history.length,
      mostFrequent: mostFrequent ? mostFrequent[0] : 'None',
      healthyPercentage,
      conditions
    };
  }, [history]);

  // Filter Logic
  const filteredHistory = useMemo(() => {
    if (activeFilter === 'All') return history;
    return history.filter(entry => entry.disease === activeFilter);
  }, [history, activeFilter]);

  const uniqueConditions = useMemo(() => {
    const set = new Set(history.map(h => h.disease));
    return ['All', ...Array.from(set)];
  }, [history]);

  // Helpers
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    }).format(date);
  };

  const getSeverityColor = (disease) => {
    if (disease === 'None detected') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (['Acne', 'Rosacea'].includes(disease)) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-red-400 bg-red-500/10 border-red-500/20';
  };

  // --- Empty State ---
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
        <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl border border-slate-800">
          <Activity size={32} className="text-slate-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-200 mb-2">{t('noAnalysisHistory', language)}</h3>
        <p className="text-slate-500 max-w-xs mb-8">{t('startAnalyzing', language)}</p>
        <button onClick={onBack} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-colors">
           Start First Scan
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen pb-10">
      
      {/* --- Header --- */}
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-100">{t('skinProgressTracker', language)}</h2>
            <p className="text-xs text-slate-500">History & Trends</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-6">
        
        {/* --- Hero Stats Grid --- */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard 
            label={t('totalAnalysesCount', language)} 
            value={stats.total} 
            icon={<LayoutGrid size={16} />}
            color="text-indigo-400"
          />
          <StatCard 
            label="Health Score" 
            value={`${stats.healthyPercentage}%`} 
            icon={<TrendingUp size={16} />}
            color={stats.healthyPercentage > 70 ? "text-emerald-400" : "text-amber-400"}
          />
          <StatCard 
            label="Frequency" 
            value={stats.mostFrequent} 
            icon={<Activity size={16} />}
            color="text-slate-300"
            isText
          />
        </div>

        {/* --- Visual Distribution Bar --- */}
        <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Condition Distribution</span>
            <span className="text-xs text-slate-500">{history.length} Scans</span>
          </div>
          <div className="flex h-3 w-full rounded-full overflow-hidden bg-slate-800">
            {Object.entries(stats.conditions).map(([cond, count], idx) => {
              // Generate color based on condition
              let bgClass = 'bg-slate-600';
              if (cond === 'None detected') bgClass = 'bg-emerald-500';
              else if (cond === 'Acne') bgClass = 'bg-amber-500';
              else if (cond === 'Eczema') bgClass = 'bg-violet-500';
              else bgClass = 'bg-red-500';

              const width = (count / stats.total) * 100;
              
              return (
                <div 
                  key={cond} 
                  className={`h-full ${bgClass}`} 
                  style={{ width: `${width}%` }} 
                  title={`${cond}: ${count}`}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            {Object.entries(stats.conditions).map(([cond, count]) => (
               <div key={cond} className="flex items-center gap-1.5">
                 <div className={`w-2 h-2 rounded-full ${
                    cond === 'None detected' ? 'bg-emerald-500' : 
                    cond === 'Acne' ? 'bg-amber-500' : 
                    cond === 'Eczema' ? 'bg-violet-500' : 'bg-red-500'
                 }`}></div>
                 <span className="text-[10px] text-slate-400">{cond} ({count})</span>
               </div>
            ))}
          </div>
        </div>

        {/* --- Filter Tabs --- */}
        <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
          {uniqueConditions.map(condition => (
            <button
              key={condition}
              onClick={() => setActiveFilter(condition)}
              className={`
                px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all border
                ${activeFilter === condition 
                  ? 'bg-slate-100 text-slate-900 border-white' 
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'}
              `}
            >
              {condition}
            </button>
          ))}
        </div>

        {/* --- Timeline Feed --- */}
        <div className="relative border-l border-slate-800 ml-3 space-y-8">
          {filteredHistory.map((entry, idx) => {
            const theme = getSeverityColor(entry.disease);
            const isHealthy = entry.disease === 'None detected';

            return (
              <div key={entry.id || idx} className="relative pl-8 group">
                {/* Timeline Dot */}
                <div className={`
                  absolute -left-[9px] top-0 w-[19px] h-[19px] rounded-full border-4 border-slate-950 flex items-center justify-center
                  ${isHealthy ? 'bg-emerald-500' : 'bg-slate-700 group-hover:bg-indigo-500 transition-colors'}
                `}>
                  {isHealthy && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>

                {/* Card */}
                <div className={`
                  p-4 rounded-2xl border transition-all duration-300 hover:translate-x-1
                  ${isHealthy 
                    ? 'bg-slate-900/30 border-slate-800 hover:border-emerald-500/30' 
                    : 'bg-slate-900 border-slate-800 hover:border-indigo-500/30'}
                `}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                       <span className={`text-sm font-bold ${theme.split(' ')[0]}`}>
                         {entry.disease}
                       </span>
                       {!isHealthy && (
                         <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                           {entry.skinType}
                         </span>
                       )}
                    </div>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                      <Clock size={10} />
                      {formatDate(entry.timestamp)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Confidence</span>
                        <span className="text-slate-200 font-bold">{entry.confidence}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${isHealthy ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${entry.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* End of list marker */}
        <div className="flex items-center gap-3 text-slate-600 justify-center pt-4">
           <div className="h-px w-12 bg-slate-800"></div>
           <span className="text-xs font-medium uppercase tracking-widest">End of History</span>
           <div className="h-px w-12 bg-slate-800"></div>
        </div>

      </div>
    </div>
  );
}

// --- Sub-component for Stats ---
const StatCard = ({ label, value, icon, color, isText }) => (
  <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 flex flex-col justify-between h-24">
    <div className={`flex items-start justify-between ${color}`}>
      {icon}
    </div>
    <div>
      <div className={`font-bold ${isText ? 'text-sm truncate' : 'text-2xl'} text-slate-100`}>
        {value}
      </div>
      <div className="text-[10px] text-slate-500 uppercase font-bold mt-1">
        {label}
      </div>
    </div>
  </div>
);