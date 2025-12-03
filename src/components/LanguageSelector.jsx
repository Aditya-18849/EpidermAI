import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { languages } from '../data/languages';

export default function LanguageSelector({ currentLanguage, onLanguageChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // UX Best Practice: Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code) => {
    onLanguageChange(code);
    setIsOpen(false);
  };

  // Helper to get current label
  const currentLabel = languages[currentLanguage] || 'Language';

  return (
    <div className="relative z-50" ref={containerRef}>
      
      {/* --- Trigger Button --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200
          ${isOpen 
            ? 'bg-slate-800 border-indigo-500/50 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]' 
            : 'bg-slate-900/50 border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600'
          }
        `}
        aria-label="Select Language"
        aria-expanded={isOpen}
      >
        <Globe size={18} className={isOpen ? 'text-indigo-400' : 'text-slate-500'} />
        
        {/* Only show code (EN, ES) on mobile to save space, full name on desktop */}
        <span className="text-sm font-medium uppercase tracking-wider hidden sm:block">
          {currentLabel}
        </span>
        <span className="text-sm font-medium uppercase tracking-wider sm:hidden">
          {currentLanguage}
        </span>

        <ChevronDown 
          size={14} 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-400' : 'text-slate-600'}`} 
        />
      </button>

      {/* --- Dropdown Menu --- */}
      {/* We use absolute positioning with a backdrop blur for that "Glass" feel */}
      <div 
        className={`
          absolute right-0 mt-2 w-48 rounded-xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden origin-top-right transition-all duration-200 ease-out
          ${isOpen ? 'transform scale-100 opacity-100 translate-y-0' : 'transform scale-95 opacity-0 -translate-y-2 pointer-events-none'}
        `}
      >
        <div className="py-1">
          {Object.entries(languages).map(([code, name]) => {
            const isActive = currentLanguage === code;
            
            return (
              <button
                key={code}
                onClick={() => handleSelect(code)}
                className={`
                  w-full text-left px-4 py-3 text-sm flex items-center justify-between group transition-colors
                  ${isActive 
                    ? 'bg-indigo-500/10 text-indigo-300' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  {/* Decorative dot for alignment */}
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-slate-700 group-hover:bg-slate-500'}`}></span>
                  <span className="font-medium">{name}</span>
                </div>
                
                {/* Active Indicator */}
                {isActive && <Check size={14} className="text-indigo-400" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}