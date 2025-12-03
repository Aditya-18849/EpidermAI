import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowRight, Calendar, MoveHorizontal, X, 
  Maximize2, History, ChevronRight, ScanLine 
} from 'lucide-react';
import { getHistory } from '../utils/storage';

// --- Sub-Component: The Interactive Slider ---
const CompareSlider = ({ before, after }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const width = rect.width;
    const newValue = Math.max(0, Math.min(100, ((x - rect.left) / width) * 100));
    setPosition(newValue);
  };

  // Mock colors to simulate different skin conditions for the demo
  const beforeColor = "bg-rose-900/40"; // Redness/Inflammation
  const afterColor = "bg-emerald-900/20"; // Healed

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-80 rounded-2xl overflow-hidden cursor-ew-resize select-none border border-slate-700 bg-slate-950 touch-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* --- Image 1: AFTER (Background) --- */}
      <div className={`absolute inset-0 flex items-center justify-center ${afterColor}`}>
         {/* Medical Grid Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         <div className="text-center opacity-50">
            <ScanLine size={48} className="mx-auto mb-2 text-emerald-500" />
            <span className="text-emerald-500 font-mono text-sm tracking-widest">CURRENT: {after.disease}</span>
         </div>
      </div>

      {/* --- Image 2: BEFORE (Clipped on top) --- */}
      <div 
        className={`absolute inset-0 flex items-center justify-center ${beforeColor} border-r border-white/20`}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="text-center opacity-60">
            <ScanLine size={48} className="mx-auto mb-2 text-rose-500" />
            <span className="text-rose-500 font-mono text-sm tracking-widest">PREVIOUS: {before.disease}</span>
        </div>
      </div>

      {/* --- The Drag Handle --- */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white/80 cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-slate-900">
          <MoveHorizontal size={20} />
        </div>
      </div>

      {/* --- Labels --- */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10 z-10">
        BEFORE ({new Date(before.timestamp).toLocaleDateString()})
      </div>
      <div className="absolute top-4 right-4 bg-emerald-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-100 border border-emerald-500/30 z-10">
        AFTER ({new Date(after.timestamp).toLocaleDateString()})
      </div>
    </div>
  );
};


// --- Main Component ---
export default function PhotoComparison({ language }) {
  const history = getHistory();
  const [selectedPair, setSelectedPair] = useState(null);

  // Logic to pair comparisons (Current vs Previous)
  const availablePairs = history.length >= 2 
    ? history.slice(0, Math.min(history.length - 1, 5)).map((entry, i) => ({
        id: i,
        after: history[i], // Newer
        before: history[i + 1] // Older
      }))
    : [];

  if (availablePairs.length === 0) {
    return (
      <div className="w-full bg-slate-950 border border-slate-800 border-dashed rounded-3xl p-10 text-center">
        <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-800">
          <History size={32} className="text-slate-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-200">No Comparison Data</h3>
        <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto">
          We need at least two scans to generate a progress report. Perform another scan to unlock this feature.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
          <History size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-100">Progress Tracking</h3>
          <p className="text-xs text-slate-400">Compare recent analysis results</p>
        </div>
      </div>

      {/* Comparison Cards List */}
      <div className="grid gap-4">
        {availablePairs.map((pair) => {
          const daysDiff = Math.ceil((new Date(pair.after.timestamp) - new Date(pair.before.timestamp)) / (1000 * 60 * 60 * 24));
          
          return (
            <button
              key={pair.id}
              onClick={() => setSelectedPair(pair)}
              className="group w-full text-left bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-5 transition-all duration-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                {/* Thumbnails */}
                <div className="flex items-center -space-x-4">
                   <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs text-slate-500 font-mono">
                      PREV
                   </div>
                   <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs text-emerald-500 font-mono z-10">
                      NOW
                   </div>
                </div>

                {/* Details */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                     <span className="text-sm font-bold text-slate-200">Comparison #{pair.id + 1}</span>
                     <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-400 border border-slate-700">
                       {daysDiff} Days apart
                     </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                     <span>{pair.before.disease}</span>
                     <ArrowRight size={12} />
                     <span className={pair.after.disease === 'None detected' ? 'text-emerald-400' : 'text-slate-300'}>
                        {pair.after.disease}
                     </span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-indigo-500 group-hover:text-white flex items-center justify-center text-slate-500 transition-colors">
                <Maximize2 size={16} />
              </div>
            </button>
          );
        })}
      </div>

      {/* --- Full Screen Modal --- */}
      {selectedPair && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h4 className="text-lg font-bold text-slate-100">Detailed Analysis</h4>
                <p className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                  <Calendar size={12} />
                  {new Date(selectedPair.before.timestamp).toLocaleDateString()} 
                  <ArrowRight size={12} /> 
                  {new Date(selectedPair.after.timestamp).toLocaleDateString()}
                </p>
              </div>
              <button 
                onClick={() => setSelectedPair(null)}
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Slider Section */}
            <div className="p-6 bg-slate-950">
               <CompareSlider before={selectedPair.before} after={selectedPair.after} />
            </div>

            {/* Stats Footer */}
            <div className="p-6 grid grid-cols-2 gap-6 bg-slate-900">
               <div>
                  <p className="text-xs text-slate-500 uppercase font-bold mb-2">Previous Status</p>
                  <p className="text-sm text-slate-300">{selectedPair.before.disease}</p>
                  <div className="mt-2 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                     <div className="h-full bg-rose-500" style={{ width: `${selectedPair.before.confidence}%` }}></div>
                  </div>
                  <p className="text-xs text-right text-rose-500 mt-1">{selectedPair.before.confidence}% Confidence</p>
               </div>
               <div>
                  <p className="text-xs text-slate-500 uppercase font-bold mb-2">Current Status</p>
                  <p className="text-sm text-slate-300">{selectedPair.after.disease}</p>
                  <div className="mt-2 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500" style={{ width: `${selectedPair.after.confidence}%` }}></div>
                  </div>
                  <p className="text-xs text-right text-emerald-500 mt-1">{selectedPair.after.confidence}% Confidence</p>
               </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}