import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Calendar, CheckCircle2, Circle, 
  Droplets, Sparkles, Clock, ShieldCheck 
} from 'lucide-react';

export default function SkinCareRoutine({ language, disease = 'None detected' }) {
  const [activeTab, setActiveTab] = useState('Morning');
  const [completedTasks, setCompletedTasks] = useState({});
  const [progress, setProgress] = useState(0);

  // --- Data Structure (Enhanced) ---
  const routines = {
    'None detected': {
      title: 'Maintenance & Protection',
      description: 'Focus on hydration and barrier preservation.',
      theme: 'emerald',
      steps: {
        'Morning': [
          { id: 'm1', text: 'Gentle Cleanser', sub: 'Remove night impurities', icon: Droplets, mandatory: true },
          { id: 'm2', text: 'Vitamin C Serum', sub: 'Antioxidant protection', icon: Sparkles, mandatory: false },
          { id: 'm3', text: 'SPF 30+ Sunscreen', sub: 'Critical protection', icon: ShieldCheck, mandatory: true }
        ],
        'Evening': [
          { id: 'e1', text: 'Double Cleanse', sub: 'Remove SPF & makeup', icon: Droplets, mandatory: true },
          { id: 'e2', text: 'Night Moisturizer', sub: 'Barrier repair', icon: Sparkles, mandatory: true }
        ],
        'Weekly': [
          { id: 'w1', text: 'Exfoliation', sub: 'Remove dead skin cells', icon: Sparkles, mandatory: false },
          { id: 'w2', text: 'Hydrating Mask', sub: 'Deep moisture boost', icon: Droplets, mandatory: false }
        ]
      }
    },
    'Acne': {
      title: 'Acne Control Protocol',
      description: 'Regulate oil production and reduce inflammation.',
      theme: 'blue',
      steps: {
        'Morning': [
          { id: 'am1', text: 'Salicylic Acid Wash', sub: 'Unclog pores', icon: Droplets, mandatory: true },
          { id: 'am2', text: 'Oil-Free Moisturizer', sub: 'Hydrate without clogging', icon: Sparkles, mandatory: true },
          { id: 'am3', text: 'Matte Sunscreen', sub: 'UV protection', icon: ShieldCheck, mandatory: true }
        ],
        'Evening': [
          { id: 'pm1', text: 'Gentle Cleanser', sub: 'Wash away pollutants', icon: Droplets, mandatory: true },
          { id: 'pm2', text: 'Benzoyl Peroxide', sub: 'Target active bacteria', icon: ShieldCheck, mandatory: true },
          { id: 'pm3', text: 'Non-Comedogenic Lotion', sub: 'Restore moisture', icon: Sparkles, mandatory: true }
        ],
        'Weekly': [
          { id: 'wk1', text: 'Clay Mask', sub: 'Absorb excess oil', icon: Sparkles, mandatory: false },
          { id: 'wk2', text: 'Pillowcase Change', sub: 'Reduce bacterial transfer', icon: Calendar, mandatory: true }
        ]
      }
    },
    // ... (Other diseases would follow similar structure)
    'Eczema': {
       title: 'Barrier Repair', 
       description: 'Soothe inflammation and lock in moisture.',
       theme: 'violet',
       steps: {
         'Morning': [{ id: 'ec1', text: 'Rinse Only', sub: 'Preserve natural oils', icon: Droplets, mandatory: true }, { id: 'ec2', text: 'Heavy Cream', sub: 'Apply within 3 mins', icon: ShieldCheck, mandatory: true }],
         'Evening': [{ id: 'ec3', text: 'Soap-Free Cleanser', sub: 'Gentle wash', icon: Droplets, mandatory: true }, { id: 'ec4', text: 'Prescription/Ointment', sub: 'Target flare-ups', icon: Sparkles, mandatory: true }],
         'Weekly': [{ id: 'ec5', text: 'Oatmeal Bath', sub: 'Soothing soak', icon: Sparkles, mandatory: false }]
       }
    }
  };

  // Fallback
  const currentRoutine = routines[disease] || routines['None detected'];
  
  // Theme Helper
  const getThemeColors = (theme) => {
    const colors = {
      emerald: { bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500/30', light: 'bg-emerald-500/10' },
      blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500/30', light: 'bg-blue-500/10' },
      violet: { bg: 'bg-violet-500', text: 'text-violet-400', border: 'border-violet-500/30', light: 'bg-violet-500/10' },
    };
    return colors[theme] || colors.emerald;
  };
  
  const theme = getThemeColors(currentRoutine.theme);

  // --- Calculations ---
  useEffect(() => {
    // Calculate total progress across all tabs
    const allSteps = [...(currentRoutine.steps.Morning || []), ...(currentRoutine.steps.Evening || [])];
    const completedCount = allSteps.filter(s => completedTasks[s.id]).length;
    const totalCount = allSteps.length;
    setProgress(totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100));
  }, [completedTasks, currentRoutine]);

  const toggleTask = (id) => {
    setCompletedTasks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      
      {/* --- Dashboard Card --- */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* Header / Hero */}
        <div className="p-6 pb-0 relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-100">{currentRoutine.title}</h2>
              <p className="text-sm text-slate-400 mt-1">{currentRoutine.description}</p>
            </div>
            
            {/* Circular Progress Widget */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path className="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                <path 
                  className={`${theme.text} transition-all duration-1000 ease-out`}
                  strokeDasharray={`${progress}, 100`} 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-[10px] font-bold text-slate-300">{progress}%</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex p-1 bg-slate-900 rounded-xl border border-slate-800">
            {['Morning', 'Evening', 'Weekly'].map((tab) => {
              const isActive = activeTab === tab;
              let Icon = Sun;
              if (tab === 'Evening') Icon = Moon;
              if (tab === 'Weekly') Icon = Calendar;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300
                    ${isActive 
                      ? `${theme.light} ${theme.text} shadow-sm` 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Icon size={16} />
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* --- Task List Area --- */}
        <div className="p-6 min-h-[300px]">
          <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-300" key={activeTab}>
            
            {currentRoutine.steps[activeTab]?.map((step, index) => {
              const isChecked = completedTasks[step.id];
              const StepIcon = step.icon;

              return (
                <div 
                  key={step.id}
                  onClick={() => toggleTask(step.id)}
                  className={`
                    group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 cursor-pointer
                    ${isChecked 
                      ? 'bg-slate-900/30 border-slate-800/50' 
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-lg'
                    }
                  `}
                >
                  {/* Visual Connector Line (for Morning/Evening flows) */}
                  {index !== currentRoutine.steps[activeTab].length - 1 && (
                    <div className={`absolute left-[29px] top-[50px] w-0.5 h-6 bg-slate-800 -z-10 ${isChecked ? 'opacity-30' : 'opacity-100'}`}></div>
                  )}

                  {/* Icon Box */}
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300
                    ${isChecked ? 'bg-slate-800 text-slate-600' : `${theme.light} ${theme.text}`}
                  `}>
                    <StepIcon size={18} />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <h4 className={`text-sm font-semibold transition-colors duration-300 ${isChecked ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {step.text}
                    </h4>
                    <p className={`text-xs transition-colors duration-300 ${isChecked ? 'text-slate-600' : 'text-slate-400'}`}>
                      {step.sub}
                    </p>
                  </div>

                  {/* Checkbox Interaction */}
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${isChecked 
                      ? `${theme.bg} border-transparent scale-110` 
                      : 'border-slate-600 group-hover:border-slate-400'
                    }
                  `}>
                    {isChecked && <CheckCircle2 size={14} className="text-white" />}
                  </div>
                </div>
              );
            })}

            {(!currentRoutine.steps[activeTab] || currentRoutine.steps[activeTab].length === 0) && (
                <div className="text-center py-10 text-slate-500">
                    <p>No specific steps for this time.</p>
                </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-2">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                <Clock size={12} />
                <span>Consistency is key. Try to perform these steps at the same time daily.</span>
            </div>
        </div>

      </div>
    </div>
  );
}