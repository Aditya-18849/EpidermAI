import React, { useEffect, useState } from 'react';
import { 
  Droplets, Moon, Activity, Utensils, Sun, 
  Smile, HandMetal, Sparkles, ChevronDown, 
  Flame, RefreshCw, Lightbulb 
} from 'lucide-react';
import { t } from '../data/languages';

export default function DailyWellnessTips({ language }) {
  const [tips, setTips] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0); // First item open by default
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Defined outside component to prevent recreation on render, 
  // but in a real app this might come from a prop or API.
  const allTips = [
    {
      id: 'hydration',
      title: 'Hydration',
      description: 'Drink at least 8 glasses of water daily. Proper hydration keeps your skin healthy and glowing.',
      Icon: Droplets,
      color: 'text-sky-400',
      bg: 'bg-sky-400/10',
      border: 'border-sky-400/20',
      gradient: 'from-sky-500/20 to-blue-600/5'
    },
    {
      id: 'sleep',
      title: 'Sleep Quality',
      description: 'Get 7-9 hours of quality sleep. Your skin repairs and regenerates mainly during deep sleep cycles.',
      Icon: Moon,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10',
      border: 'border-indigo-400/20',
      gradient: 'from-indigo-500/20 to-purple-600/5'
    },
    {
      id: 'exercise',
      title: 'Active Living',
      description: 'Regular exercise improves blood circulation, delivering oxygen and nutrients to skin cells.',
      Icon: Activity,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
      border: 'border-emerald-400/20',
      gradient: 'from-emerald-500/20 to-teal-600/5'
    },
    {
      id: 'nutrition',
      title: 'Clean Nutrition',
      description: 'Eat foods rich in antioxidants. Berries, leafy greens, and nuts help fight aging free radicals.',
      Icon: Utensils,
      color: 'text-orange-400',
      bg: 'bg-orange-400/10',
      border: 'border-orange-400/20',
      gradient: 'from-orange-500/20 to-amber-600/5'
    },
    {
      id: 'sun',
      title: 'Sun Defense',
      description: 'UV rays cause 90% of skin aging. Use SPF 30+ daily, even when it is cloudy outside.',
      Icon: Sun,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/20',
      gradient: 'from-amber-500/20 to-yellow-600/5'
    },
    {
      id: 'stress',
      title: 'Mindfulness',
      description: 'High cortisol (stress) triggers oil production. Try 5 minutes of box-breathing today.',
      Icon: Smile,
      color: 'text-rose-400',
      bg: 'bg-rose-400/10',
      border: 'border-rose-400/20',
      gradient: 'from-rose-500/20 to-pink-600/5'
    },
    {
      id: 'hygiene',
      title: 'Face Touching',
      description: 'The average person touches their face 23 times an hour. Try to break the habit to reduce breakouts.',
      Icon: HandMetal, // Abstract representation for hand
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10',
      border: 'border-cyan-400/20',
      gradient: 'from-cyan-500/20 to-blue-600/5'
    },
    {
      id: 'bedding',
      title: 'Clean Environment',
      description: 'Change pillowcases every 2-3 days. Cotton absorbs oils and bacteria that transfer back to your face.',
      Icon: Sparkles,
      color: 'text-violet-400',
      bg: 'bg-violet-400/10',
      border: 'border-violet-400/20',
      gradient: 'from-violet-500/20 to-fuchsia-600/5'
    }
  ];

  const refreshTips = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const shuffled = [...allTips].sort(() => Math.random() - 0.5);
      setTips(shuffled.slice(0, 3));
      setActiveIndex(0); // Reset accordion
      setIsRefreshing(false);
    }, 400); // Fake delay for animation feel
  };

  useEffect(() => {
    refreshTips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full max-w-md mx-auto text-slate-200">
      
      {/* --- Header Section --- */}
      <div className="flex items-end justify-between mb-6 px-1">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 shadow-[0_0_15px_-3px_rgba(251,191,36,0.2)]">
            <Lightbulb size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-100 tracking-tight">
              Daily Wellness
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Curated for you today
            </p>
          </div>
        </div>
        
        <button 
          onClick={refreshTips}
          disabled={isRefreshing}
          className="p-2 text-slate-500 hover:text-slate-300 hover:bg-slate-800 rounded-lg transition-all active:scale-95"
          title="Get new tips"
        >
          <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* --- Tips List --- */}
      <div className={`space-y-3 transition-opacity duration-300 ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
        {tips.map((tip, idx) => {
          const isActive = activeIndex === idx;
          const { Icon } = tip;
          
          return (
            <div
              key={tip.id}
              onClick={() => setActiveIndex(isActive ? -1 : idx)}
              className={`
                group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer
                ${isActive ? `bg-slate-900 ${tip.border} shadow-lg` : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}
              `}
            >
              {/* Subtle Gradient Background for Active State */}
              {isActive && (
                <div className={`absolute inset-0 bg-gradient-to-r ${tip.gradient} opacity-100 transition-opacity`} />
              )}

              <div className="relative z-10 p-4">
                <div className="flex items-center gap-4">
                  {/* Icon Box */}
                  <div className={`
                    flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                    ${isActive ? `${tip.bg} ${tip.color}` : 'bg-slate-800 text-slate-500 group-hover:bg-slate-800/80 group-hover:text-slate-400'}
                  `}>
                    <Icon size={22} strokeWidth={2.5} />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-semibold text-sm transition-colors ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>
                        {tip.title}
                      </h4>
                      <ChevronDown 
                        size={16} 
                        className={`text-slate-500 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} 
                      />
                    </div>
                    
                    {/* Collapsible Section */}
                    <div 
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${isActive ? 'grid-rows-[1fr] mt-2' : 'grid-rows-[0fr]'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm text-slate-400 leading-relaxed opacity-90">
                          {tip.description}
                        </p>
                        
                        {/* "Read" Indicator / Action */}
                        <div className="mt-3 flex items-center gap-2">
                           <span className={`text-[10px] font-bold uppercase tracking-wider ${tip.color} opacity-80`}>
                             Recommended Action
                           </span>
                           <div className={`h-px flex-1 bg-gradient-to-r ${tip.gradient} opacity-50`}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* --- Streak Widget --- */}
      <div className="mt-6 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 p-5 group">
        
        {/* Decorative background glow */}
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors"></div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 blur opacity-40 animate-pulse"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg border border-orange-300/20 text-white">
                <Flame size={20} fill="currentColor" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">Consistency is Key</p>
              <p className="text-xs text-slate-500">You're doing great!</p>
            </div>
          </div>
          
          <div className="flex flex-col items-end">
             <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-orange-300 to-orange-500">
               {Math.floor(Math.random() * 7) + 1}
             </span>
             <span className="text-[10px] uppercase tracking-wide text-slate-500 font-bold">Day Streak</span>
          </div>
        </div>
      </div>
    </div>
  );
}