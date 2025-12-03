import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, Minus, Activity, 
  ShieldCheck, AlertTriangle, HeartPulse, Sparkles, 
  ArrowUpRight, Calendar
} from 'lucide-react';
import { getHistory } from '../utils/storage';
import { t } from '../data/languages';

export default function HealthScoreDashboard({ language }) {
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [trend, setTrend] = useState('stable'); // 'improving' | 'declining' | 'stable'
  const [historyData, setHistoryData] = useState([]); // For sparkline
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const history = getHistory();
    
    // --- 1. Calculate Score Logic (Preserved & Refined) ---
    let totalScore = 100;
    // We take more data points for the sparkline, but use recent for score
    const recentAnalyses = history.slice(0, 7); 

    if (history.length > 0) {
      recentAnalyses.forEach(analysis => {
        if (analysis.disease === 'None detected') totalScore -= 0;
        else if (analysis.disease === 'Acne') totalScore -= 15;
        else if (analysis.disease === 'Eczema') totalScore -= 20;
        else totalScore -= 25;
      });
    }

    const finalScore = Math.max(0, Math.min(100, totalScore));
    setScore(finalScore);

    // --- 2. Animate Score Number ---
    let currentScore = 0;
    const timer = setInterval(() => {
      currentScore += (finalScore / 40); // Faster animation
      if (currentScore >= finalScore) {
        setDisplayScore(finalScore);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(currentScore));
      }
    }, 20);

    // --- 3. Determine Trend & Sparkline Data ---
    if (recentAnalyses.length >= 2) {
      const newer = recentAnalyses[0];
      const older = recentAnalyses[recentAnalyses.length - 1];
      
      // logic specific to skin conditions
      if (newer.disease === 'None detected' && older.disease !== 'None detected') setTrend('improving');
      else if (newer.disease !== 'None detected' && older.disease === 'None detected') setTrend('declining');
      else setTrend('stable');
    }

    // Generate mock historical data points for the sparkline if real history is short
    // In a real app, map your actual historical scores here
    const mockSparkline = history.length > 0 
      ? history.slice(0, 7).map((_, i) => finalScore - (Math.random() * 10 - 5)) 
      : [80, 82, 85, 84, 88, 90, 100]; 
    setHistoryData(mockSparkline.reverse());

    // --- 4. Generate Insights ---
    const newInsights = [];
    if (finalScore >= 80) {
      newInsights.push({ 
        title: 'Excellent Condition', 
        text: 'Your skin barrier appears strong. Keep up your current routine.', 
        icon: ShieldCheck, 
        color: 'text-emerald-400', 
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20'
      });
    } else if (finalScore < 60) {
      newInsights.push({ 
        title: 'Attention Needed', 
        text: 'Recent analysis indicates persistent issues. Dermatologist visit recommended.', 
        icon: AlertTriangle, 
        color: 'text-red-400', 
        bg: 'bg-red-500/10',
        border: 'border-red-500/20'
      });
    }

    if (recentAnalyses.some(a => a.disease === 'Acne')) {
      newInsights.push({ 
        title: 'Acne Detected', 
        text: 'Consider adding Salicylic Acid to your evening routine.', 
        icon: Sparkles, 
        color: 'text-blue-400', 
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20'
      });
    }
    
    // Default insight if empty
    if(newInsights.length === 0) {
        newInsights.push({
            title: 'Monitoring Active',
            text: 'Continue scanning daily to build a more accurate health profile.',
            icon: Activity,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20'
        })
    }

    setInsights(newInsights);
    return () => clearInterval(timer);
  }, []);

  // --- Visual Helpers ---
  const getTheme = () => {
    if (score >= 80) return { color: 'text-emerald-400', stroke: '#34d399', label: 'Excellent' };
    if (score >= 60) return { color: 'text-amber-400', stroke: '#fbbf24', label: 'Fair' };
    return { color: 'text-red-400', stroke: '#f87171', label: 'Poor' };
  };
  
  const theme = getTheme();
  
  // SVG Config
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="w-full max-w-2xl mx-auto">
      
      {/* --- Main Dashboard Card --- */}
      <div className="relative overflow-hidden bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl p-6 md:p-8">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
               <HeartPulse size={24} />
             </div>
             <div>
               <h2 className="text-lg font-bold text-slate-100">Skin Health Index</h2>
               <p className="text-xs text-slate-500">Real-time analysis based on recent scans</p>
             </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800">
            <Calendar size={12} className="text-slate-500" />
            <span className="text-xs text-slate-400 font-medium">Last 7 Days</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left: Radial Score */}
          <div className="relative flex items-center justify-center">
             {/* Glow Effect */}
             <div className={`absolute w-32 h-32 ${theme.color.replace('text-', 'bg-')}/10 blur-3xl rounded-full`}></div>
             
             <svg className="w-48 h-48 transform -rotate-90">
                {/* Track */}
                <circle
                  cx="96" cy="96" r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800/50"
                />
                {/* Progress */}
                <circle
                  cx="96" cy="96" r={radius}
                  fill="none"
                  stroke={theme.stroke}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000 ease-out drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                />
             </svg>
             
             {/* Center Text */}
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className={`text-5xl font-mono font-bold tracking-tighter ${theme.color}`}>
                  {displayScore}
                </span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">
                  {theme.label}
                </span>
             </div>
          </div>

          {/* Right: Trend & Stats */}
          <div className="space-y-6">
            
            {/* Trend Indicator */}
            <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-sm text-slate-400 font-medium">Weekly Trend</span>
                 {trend === 'improving' && <TrendingUp size={16} className="text-emerald-400" />}
                 {trend === 'declining' && <TrendingDown size={16} className="text-red-400" />}
                 {trend === 'stable' && <Minus size={16} className="text-slate-400" />}
               </div>
               
               {/* SVG Sparkline Graph */}
               <div className="h-16 w-full flex items-end gap-1">
                 {historyData.map((val, idx) => {
                    const height = `${(val / 100) * 100}%`;
                    const opacity = 0.3 + (idx / historyData.length) * 0.7; // Fade effect
                    return (
                      <div key={idx} className="flex-1 bg-slate-800 rounded-t-sm relative group">
                        <div 
                          className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-1000 ${theme.color.replace('text-', 'bg-')}`}
                          style={{ height: height, opacity: opacity }}
                        ></div>
                      </div>
                    )
                 })}
               </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                 <p className="text-xs text-slate-500 mb-1">Status</p>
                 <p className={`text-sm font-bold ${trend === 'improving' ? 'text-emerald-400' : 'text-slate-200'}`}>
                   {trend === 'improving' ? 'Recovering' : trend === 'declining' ? 'Flaring Up' : 'Stabilized'}
                 </p>
              </div>
              <div className="flex-1">
                 <p className="text-xs text-slate-500 mb-1">Consistency</p>
                 <p className="text-sm font-bold text-slate-200">
                    {historyData.length > 2 ? 'High' : 'Low'}
                 </p>
              </div>
            </div>

          </div>
        </div>

        {/* --- Insights Footer --- */}
        <div className="mt-8 grid grid-cols-1 gap-3">
          {insights.map((insight, idx) => (
            <div key={idx} className={`flex items-start gap-4 p-4 rounded-xl border ${insight.bg} ${insight.border} transition-transform hover:scale-[1.01]`}>
              <div className={`p-2 rounded-lg bg-slate-950/30 ${insight.color}`}>
                <insight.icon size={20} />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${insight.color} mb-0.5`}>{insight.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{insight.text}</p>
              </div>
              <ArrowUpRight size={16} className={`ml-auto opacity-50 ${insight.color}`} />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}