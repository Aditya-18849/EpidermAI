import React, { useState } from 'react'
import { getHistory } from '../utils/storage'
import { t } from '../data/languages'

export default function PhotoComparison({ language }) {
  const history = getHistory()
  const [selectedPair, setSelectedPair] = useState(null)
  const [comparisonPosition, setComparisonPosition] = useState(50)

  const availablePairs = []
  if (history.length >= 2) {
    for (let i = 0; i < Math.min(history.length - 1, 3); i++) {
      availablePairs.push({
        before: history[i + 1],
        after: history[i],
        index: i
      })
    }
  }

  const handleSliderChange = (e) => {
    setComparisonPosition(e.target.value)
  }

  if (availablePairs.length === 0) {
    return (
      <div className="w-full relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl p-10 text-center border border-slate-700/50 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5"></div>
        <div className="relative z-10">
          <div className="inline-block p-4 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full mb-4 animate-pulse">
            <span className="text-5xl">📸</span>
          </div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-3">
            No Comparisons Available
          </h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Complete at least two analyses to unlock progress tracking and before/after comparisons
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg">
          <span className="text-2xl">📊</span>
        </div>
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
          Progress Comparison
        </h3>
      </div>

      <div className="space-y-5">
        {availablePairs.map((pair) => (
          <div
            key={pair.index}
            className="group relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl p-5 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10"
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-500"></div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
                    <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                      Comparison #{pair.index + 1}
                    </span>
                  </div>
                  <div className="h-1 w-1 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-full">
                  <span className="font-medium">{new Date(pair.before.timestamp).toLocaleDateString()}</span>
                  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <span className="font-medium">{new Date(pair.after.timestamp).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Comparison Cards */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Before Card */}
                <div className="relative group/card overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
                  <div className="absolute top-2 left-2 px-2 py-1 bg-slate-900/80 backdrop-blur-sm rounded-md border border-slate-700/50">
                    <p className="text-xs font-semibold text-cyan-400">Before</p>
                  </div>
                  <div className="relative mt-6 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-lg h-32 flex items-center justify-center border border-slate-700/50 overflow-hidden group-hover/card:border-cyan-500/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                    <span className="text-4xl relative z-10 transform group-hover/card:scale-110 transition-transform duration-300">📷</span>
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-sm font-bold text-slate-200">{pair.before.disease}</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                          style={{ width: `${pair.before.confidence || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-400">{pair.before.confidence}%</span>
                    </div>
                  </div>
                </div>

                {/* After Card */}
                <div className="relative group/card overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300">
                  <div className="absolute top-2 left-2 px-2 py-1 bg-slate-900/80 backdrop-blur-sm rounded-md border border-slate-700/50">
                    <p className="text-xs font-semibold text-purple-400">After</p>
                  </div>
                  <div className="relative mt-6 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 rounded-lg h-32 flex items-center justify-center border border-slate-700/50 overflow-hidden group-hover/card:border-purple-500/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                    <span className="text-4xl relative z-10 transform group-hover/card:scale-110 transition-transform duration-300">📷</span>
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-sm font-bold text-slate-200">{pair.after.disease}</p>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                          style={{ width: `${pair.after.confidence || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-400">{pair.after.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* View Details Button */}
              <button
                onClick={() => setSelectedPair(pair)}
                className="group/btn w-full relative overflow-hidden py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-cyan-500/25 transform hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View Detailed Comparison
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPair && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={() => setSelectedPair(null)}
        >
          <div
            className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 max-w-3xl w-full border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  Detailed Analysis Comparison
                </h4>
                <button
                  onClick={() => setSelectedPair(null)}
                  className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors group"
                >
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-slate-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Comparison Slider */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-cyan-400">Before</span>
                  <span className="text-sm font-semibold text-purple-400">After</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={comparisonPosition}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>

              {/* Detailed Comparison Grid */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Before Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <p className="text-sm font-bold text-cyan-400 uppercase tracking-wider">Before Analysis</p>
                  </div>
                  <div className="relative bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-xl h-48 flex items-center justify-center border border-slate-700/50 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-6xl relative z-10">📷</span>
                  </div>
                  <div className="space-y-3 bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Condition</span>
                      <span className="text-sm font-bold text-slate-200 text-right">{selectedPair.before.disease}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Skin Type</span>
                      <span className="text-sm font-semibold text-slate-300 text-right">{selectedPair.before.skinType}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Confidence</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-700/50 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
                            style={{ width: `${selectedPair.before.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-cyan-400">{selectedPair.before.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* After Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <p className="text-sm font-bold text-purple-400 uppercase tracking-wider">After Analysis</p>
                  </div>
                  <div className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl h-48 flex items-center justify-center border border-slate-700/50 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-6xl relative z-10">📷</span>
                  </div>
                  <div className="space-y-3 bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Condition</span>
                      <span className="text-sm font-bold text-slate-200 text-right">{selectedPair.after.disease}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Skin Type</span>
                      <span className="text-sm font-semibold text-slate-300 text-right">{selectedPair.after.skinType}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                    <div className="flex items-start justify-between">
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Confidence</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-700/50 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                            style={{ width: `${selectedPair.after.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-purple-400">{selectedPair.after.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedPair(null)}
                className="w-full py-3 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white rounded-xl transition-all duration-300 font-semibold border border-slate-700/50 hover:border-slate-600"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #a855f7);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
          transition: all 0.2s;
        }
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
        }
        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #a855f7);
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
          transition: all 0.2s;
        }
        .slider-thumb::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
        }
      `}</style>
    </div>
  )
}
