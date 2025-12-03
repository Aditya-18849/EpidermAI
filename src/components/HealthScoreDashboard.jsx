import React, { useState, useEffect } from 'react'
import { getHistory } from '../utils/storage'
import { t } from '../data/languages'

export default function HealthScoreDashboard({ language }) {
  const [score, setScore] = useState(0)
  const [displayScore, setDisplayScore] = useState(0)
  const [trend, setTrend] = useState('stable')
  const [insights, setInsights] = useState([])

  useEffect(() => {
    const history = getHistory()
    if (history.length === 0) {
      setScore(100)
      setDisplayScore(100)
      return
    }

    // Calculate health score based on analysis history
    let totalScore = 100
    const recentAnalyses = history.slice(0, 7)

    recentAnalyses.forEach(analysis => {
      if (analysis.disease === 'None detected') {
        totalScore -= 0
      } else if (analysis.disease === 'Acne') {
        totalScore -= 15
      } else if (analysis.disease === 'Eczema') {
        totalScore -= 20
      } else {
        totalScore -= 25
      }
    })

    const finalScore = Math.max(0, Math.min(100, totalScore))
    setScore(finalScore)

    // Animate score counting
    let currentScore = 0
    const increment = finalScore / 50
    const timer = setInterval(() => {
      currentScore += increment
      if (currentScore >= finalScore) {
        setDisplayScore(finalScore)
        clearInterval(timer)
      } else {
        setDisplayScore(Math.floor(currentScore))
      }
    }, 20)

    // Determine trend
    if (recentAnalyses.length >= 2) {
      const older = recentAnalyses[recentAnalyses.length - 1]
      const newer = recentAnalyses[0]
      if (newer.disease === 'None detected' && older.disease !== 'None detected') {
        setTrend('improving')
      } else if (newer.disease !== 'None detected' && older.disease === 'None detected') {
        setTrend('declining')
      } else {
        setTrend('stable')
      }
    }

    // Generate insights
    const newInsights = []
    if (finalScore >= 80) newInsights.push({ text: 'Your skin is in great condition!', icon: '✨', color: 'from-green-500 to-emerald-500' })
    if (finalScore < 60) newInsights.push({ text: 'Consider consulting a dermatologist', icon: '👨‍⚕️', color: 'from-orange-500 to-red-500' })
    if (recentAnalyses.some(a => a.disease === 'Acne')) newInsights.push({ text: 'Focus on acne care routine', icon: '🎯', color: 'from-blue-500 to-cyan-500' })
    if (recentAnalyses.length >= 3) newInsights.push({ text: 'Consistent monitoring helps track improvement', icon: '📈', color: 'from-purple-500 to-pink-500' })

    setInsights(newInsights)

    return () => clearInterval(timer)
  }, [])

  const getScoreColor = () => {
    if (score >= 80) return 'from-green-500 to-emerald-600'
    if (score >= 60) return 'from-yellow-500 to-orange-600'
    return 'from-red-500 to-pink-600'
  }

  const getScoreGradient = () => {
    if (score >= 80) return { start: '#22c55e', end: '#10b981' }
    if (score >= 60) return { start: '#f59e0b', end: '#f97316' }
    return { start: '#ef4444', end: '#ec4899' }
  }

  const getTrendIcon = () => {
    if (trend === 'improving') return '📈'
    if (trend === 'declining') return '📉'
    return '➡️'
  }

  const getTrendText = () => {
    if (trend === 'improving') return 'Improving'
    if (trend === 'declining') return 'Needs Attention'
    return 'Stable'
  }

  const getTrendColor = () => {
    if (trend === 'improving') return 'text-green-400'
    if (trend === 'declining') return 'text-red-400'
    return 'text-cyan-400'
  }

  const circumference = 2 * Math.PI * 40
  const strokeDashoffset = circumference - (displayScore / 100) * circumference

  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl p-8 mb-6 border border-slate-700/50 shadow-2xl">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl">
            <span className="text-2xl">💚</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Health Score
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Your overall skin health status</p>
          </div>
        </div>

        {/* Score Display */}
        <div className="flex items-center justify-between mb-8">
          {/* Score Number */}
          <div className="flex-1">
            <div className="flex items-baseline gap-2 mb-3">
              <span className={`text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r ${getScoreColor()}`}>
                {Math.round(displayScore)}
              </span>
              <span className="text-3xl text-slate-500 font-bold">/100</span>
            </div>

            {/* Trend Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700/50">
              <span className="text-xl">{getTrendIcon()}</span>
              <span className={`text-sm font-bold ${getTrendColor()}`}>
                {getTrendText()}
              </span>
            </div>
          </div>

          {/* Circular Progress */}
          <div className="relative w-40 h-40 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(148, 163, 184, 0.1)"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={`url(#gradient-score)`}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                style={{ filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.5))' }}
              />
              <defs>
                <linearGradient id="gradient-score" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={getScoreGradient().start} />
                  <stop offset="100%" stopColor={getScoreGradient().end} />
                </linearGradient>
              </defs>
            </svg>
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-16 h-16 bg-gradient-to-br ${getScoreColor()} rounded-full flex items-center justify-center shadow-lg animate-pulse`}>
                <span className="text-3xl">{getTrendIcon()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-3 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50">
            <div
              className={`h-full bg-gradient-to-r ${getScoreColor()} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
              style={{ width: `${displayScore}%` }}
            >
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
        </div>

        {/* Insights */}
        {insights.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Personalized Insights</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:shadow-lg"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${insight.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  <div className="relative z-10 flex items-start gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${insight.color} rounded-lg flex items-center justify-center shadow-md`}>
                      <span className="text-xl">{insight.icon}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed flex-1">
                      {insight.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  )
}
