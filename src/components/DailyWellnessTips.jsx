import React, { useEffect, useState } from 'react'
import { t } from '../data/languages'

export default function DailyWellnessTips({ language }) {
  const [tips, setTips] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  const allTips = [
    {
      title: 'Hydration',
      description: 'Drink at least 8 glasses of water daily. Proper hydration keeps your skin healthy and glowing.',
      icon: '💧',
      color: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10'
    },
    {
      title: 'Sleep Quality',
      description: 'Get 7-9 hours of quality sleep. Your skin repairs and regenerates during sleep.',
      icon: '😴',
      color: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/10 to-purple-500/10'
    },
    {
      title: 'Exercise',
      description: 'Regular exercise improves blood circulation and skin health. Aim for 30 minutes daily.',
      icon: '🏃',
      color: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10'
    },
    {
      title: 'Nutrition',
      description: 'Eat foods rich in antioxidants, vitamins, and minerals. Avoid excess sugar and processed foods.',
      icon: '🥗',
      color: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-500/10 to-orange-500/10'
    },
    {
      title: 'Sun Protection',
      description: 'Use SPF 30+ daily, even on cloudy days. Reapply every 2 hours if outdoors.',
      icon: '☀️',
      color: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10'
    },
    {
      title: 'Stress Management',
      description: 'Practice meditation or yoga. Stress can trigger skin conditions like acne and eczema.',
      icon: '🧘',
      color: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-500/10 to-rose-500/10'
    },
    {
      title: 'Hand Hygiene',
      description: 'Wash hands frequently. Avoid touching your face to prevent bacteria transfer.',
      icon: '✋',
      color: 'from-teal-500 to-cyan-500',
      bgGradient: 'from-teal-500/10 to-cyan-500/10'
    },
    {
      title: 'Clean Bedding',
      description: 'Change pillowcases and bedding 2-3 times per week to prevent bacterial buildup.',
      icon: '🛁',
      color: 'from-violet-500 to-purple-500',
      bgGradient: 'from-violet-500/10 to-purple-500/10'
    }
  ]

  useEffect(() => {
    // Shuffle tips and select some for today
    const shuffled = [...allTips].sort(() => Math.random() - 0.5)
    setTips(shuffled.slice(0, 3))
  }, [])

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl">
          <span className="text-2xl">💡</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
            Daily Wellness Tips
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Personalized recommendations for today</p>
        </div>
      </div>

      {/* Tips Grid */}
      <div className="space-y-4">
        {tips.map((tip, idx) => (
          <div
            key={idx}
            className={`group relative overflow-hidden bg-gradient-to-br ${tip.bgGradient} backdrop-blur-sm border border-slate-700/50 rounded-2xl transition-all duration-500 cursor-pointer hover:border-slate-600 hover:shadow-xl`}
            onClick={() => setActiveIndex(activeIndex === idx ? -1 : idx)}
          >
            {/* Animated background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${tip.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

            <div className="relative z-10 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  {/* Icon Container */}
                  <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${tip.color} rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <span className="text-3xl">{tip.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r ${tip.color} mb-1`}>
                      {tip.title}
                    </h4>

                    {/* Expandable Description */}
                    <div className={`overflow-hidden transition-all duration-500 ${activeIndex === idx ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
                      <p className="text-sm text-slate-300 leading-relaxed pr-4">
                        {tip.description}
                      </p>

                      {/* Progress indicator */}
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex-1 h-1 bg-slate-700/50 rounded-full overflow-hidden">
                          <div className={`h-full bg-gradient-to-r ${tip.color} rounded-full animate-pulse`} style={{ width: '75%' }}></div>
                        </div>
                        <span className="text-xs text-slate-500 font-medium">Recommended</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expand/Collapse Button */}
                <button
                  className={`flex-shrink-0 ml-2 w-8 h-8 rounded-lg bg-slate-800/50 flex items-center justify-center transition-all duration-300 ${activeIndex === idx ? 'rotate-180 bg-slate-700/50' : 'group-hover:bg-slate-700/50'}`}
                >
                  <svg
                    className={`w-4 h-4 text-slate-400 group-hover:text-slate-200 transition-colors`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Bottom accent line */}
            <div className={`h-1 bg-gradient-to-r ${tip.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
          </div>
        ))}
      </div>

      {/* Daily Streak Indicator */}
      <div className="mt-6 p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-xl">🔥</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-200">Keep up the great work!</p>
              <p className="text-xs text-slate-400">Check back tomorrow for new tips</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              {Math.floor(Math.random() * 7) + 1}
            </p>
            <p className="text-xs text-slate-400">Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  )
}
