import React, { useState } from 'react';
import { 
  ArrowRight, RefreshCcw, Copy, Check, 
  Activity, ShieldCheck, AlertTriangle, FileText, Share2 
} from 'lucide-react';
import { t } from '../data/languages';

export default function Results({ result, language, onBack, onViewDiseaseInfo }) {
  const [copied, setCopied] = useState(false);

  // --- 1. Dynamic Severity Logic ---
  // Determine the visual theme based on the result
  const getTheme = () => {
    const disease = result?.disease?.toLowerCase() || '';
    if (disease.includes('none') || disease.includes('healthy')) {
      return {
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
        icon: ShieldCheck,
        status: 'Healthy'
      };
    }
    if (disease.includes('acne') || disease.includes('rosacea')) {
      return {
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20',
        icon: Activity,
        status: 'Moderate'
      };
    }
    return {
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      icon: AlertTriangle,
      status: 'Attention'
    };
  };

  const theme = getTheme();
  const Icon = theme.icon;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- Main Result Card --- */}
      <div className={`relative overflow-hidden rounded-3xl border ${theme.border} bg-slate-900 shadow-2xl`}>
        
        {/* Decorative Glow */}
        <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full ${theme.bg.replace('/10', '/20')} blur-[80px] pointer-events-none`}></div>

        <div className="relative z-10 p-8 flex flex-col items-center text-center">
          
          {/* Status Badge */}
          <div className={`mb-6 px-4 py-1.5 rounded-full border ${theme.border} ${theme.bg} backdrop-blur-md`}>
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.color}`}>
              {theme.status} Detected
            </span>
          </div>

          {/* Icon & Diagnosis */}
          <div className={`mb-6 p-4 rounded-full ${theme.bg} ring-1 ring-inset ${theme.border}`}>
            <Icon size={48} className={theme.color} />
          </div>

          <h2 className="text-3xl font-bold text-slate-100 mb-2">
            {result.disease}
          </h2>
          
          <p className="text-slate-400 text-sm mb-8 max-w-[260px]">
            AI Analysis identified traits consistent with this condition.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full mb-2">
            {/* Confidence Widget */}
            <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group">
               <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-${theme.color.split('-')[1]}-500 to-transparent w-full opacity-50`}></div>
               <span className="text-xs text-slate-500 uppercase font-bold mb-1">{t('confidence', language)}</span>
               <div className="flex items-baseline gap-1">
                 <span className={`text-2xl font-bold ${theme.color}`}>{result.confidence}</span>
                 <span className="text-sm text-slate-500">%</span>
               </div>
            </div>

            {/* Skin Type Widget */}
            <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
               <span className="text-xs text-slate-500 uppercase font-bold mb-1">{t('skinType', language)}</span>
               <span className="text-lg font-semibold text-slate-200 capitalize">
                 {result.skinType}
               </span>
            </div>
          </div>
        </div>

        {/* --- Action Area (Bottom of Card) --- */}
        <div className="p-4 bg-slate-950/30 border-t border-slate-800 flex flex-col gap-3">
          
          {/* Primary Action */}
          <button 
            onClick={onViewDiseaseInfo}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 group transition-all duration-300
              ${theme.status === 'Healthy' 
                ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/20' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20'}
            `}
          >
            <FileText size={20} />
            {t('learnMore', language)}
            <ArrowRight size={18} className="opacity-70 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary Actions Row */}
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <button 
              onClick={onBack}
              className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCcw size={18} />
              {t('analyzeAnother', language)}
            </button>

            <button 
              onClick={handleCopy}
              className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700 hover:border-slate-600"
              title={t('copyJSON', language)}
            >
              {copied ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- Footer Disclaimer --- */}
      <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-slate-900/50 border border-slate-800/50">
        <div className="bg-slate-800 p-1.5 rounded-lg shrink-0">
          <Activity size={16} className="text-slate-400" />
        </div>
        <div className="text-xs text-slate-500 leading-relaxed">
          <strong className="text-slate-400 block mb-0.5">{t('note', language)}</strong>
          {t('demoNote', language)} This result is for informational purposes only.
        </div>
      </div>

    </div>
  );
}