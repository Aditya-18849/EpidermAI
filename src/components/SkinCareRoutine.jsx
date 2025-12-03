import React, { useState } from 'react'
import { t } from '../data/languages'

export default function SkinCareRoutine({ language, disease = 'None detected' }) {
  const [expanded, setExpanded] = useState(null)
  const [checkedTasks, setCheckedTasks] = useState({})

  const routines = {
    'None detected': {
      title: 'Maintenance Routine',
      emoji: '✨',
      color: 'from-emerald-500 to-teal-500',
      steps: [
        { time: 'Morning', icon: '🌅', tasks: ['Cleanse with gentle cleanser', 'Apply moisturizer', 'Use SPF 30+ sunscreen'], timeColor: 'from-yellow-500 to-orange-500' },
        { time: 'Evening', icon: '🌙', tasks: ['Cleanse gently', 'Apply night serum', 'Use night moisturizer'], timeColor: 'from-indigo-500 to-purple-500' },
        { time: 'Weekly', icon: '📅', tasks: ['Gentle exfoliation', 'Hydrating mask', 'Rest day from treatments'], timeColor: 'from-pink-500 to-rose-500' }
      ]
    },
    'Acne': {
      title: 'Acne Control Routine',
      emoji: '🎯',
      color: 'from-blue-500 to-cyan-500',
      steps: [
        { time: 'Morning', icon: '🌅', tasks: ['Salicylic acid cleanser', 'Lightweight moisturizer', 'Non-comedogenic sunscreen'], timeColor: 'from-yellow-500 to-orange-500' },
        { time: 'Evening', icon: '🌙', tasks: ['Benzoyl peroxide cleanser', 'Spot treatment', 'Oil-free moisturizer'], timeColor: 'from-indigo-500 to-purple-500' },
        { time: 'Weekly', icon: '📅', tasks: ['Clay mask', 'Avoid harsh scrubbing', 'Hydration focus'], timeColor: 'from-pink-500 to-rose-500' }
      ]
    },
    'Eczema': {
      title: 'Eczema Care Routine',
      emoji: '🧴',
      color: 'from-violet-500 to-purple-500',
      steps: [
        { time: 'Morning', icon: '🌅', tasks: ['Lukewarm water rinse', 'Rich moisturizer (within 3 min)', 'Fragrance-free products'], timeColor: 'from-yellow-500 to-orange-500' },
        { time: 'Evening', icon: '🌙', tasks: ['Gentle cleansing', 'Intensive moisturizer', 'Consider prescribed treatment'], timeColor: 'from-indigo-500 to-purple-500' },
        { time: 'Weekly', icon: '📅', tasks: ['No hot baths/showers', 'Avoid irritants', 'Patch test new products'], timeColor: 'from-pink-500 to-rose-500' }
      ]
    },
    'Psoriasis': {
      title: 'Psoriasis Care Routine',
      emoji: '💊',
      color: 'from-red-500 to-pink-500',
      steps: [
        { time: 'Morning', icon: '🌅', tasks: ['Mild cleanser', 'Medicated lotion', 'Sun protection'], timeColor: 'from-yellow-500 to-orange-500' },
        { time: 'Evening', icon: '🌙', tasks: ['Soothing wash', 'Coal tar/salicylic treatment', 'Thick moisturizer'], timeColor: 'from-indigo-500 to-purple-500' },
        { time: 'Weekly', icon: '📅', tasks: ['Dermaplaning safe areas', 'Salt bath soak', 'Stress management'], timeColor: 'from-pink-500 to-rose-500' }
      ]
    },
    'Rosacea': {
      title: 'Rosacea Management',
      emoji: '🔴',
      color: 'from-orange-500 to-red-500',
      steps: [
        { time: 'Morning', icon: '🌅', tasks: ['Cool water rinse', 'Azelaic acid serum', 'Mineral sunscreen SPF 50+'], timeColor: 'from-yellow-500 to-orange-500' },
        { time: 'Evening', icon: '🌙', tasks: ['Gentle cleanser', 'Niacinamide treatment', 'Calming moisturizer'], timeColor: 'from-indigo-500 to-purple-500' },
        { time: 'Weekly', icon: '📅', tasks: ['Avoid triggers', 'No hot water', 'Gentle care only'], timeColor: 'from-pink-500 to-rose-500' }
      ]
    }
  }

  const routine = routines[disease] || routines['None detected']

  const toggleTask = (stepIdx, taskIdx) => {
    const key = `${stepIdx}-${taskIdx}`
    setCheckedTasks(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-2xl">
      {/* Background decoration */}
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${routine.color} opacity-5 rounded-full blur-3xl`}></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className={`w-16 h-16 bg-gradient-to-br ${routine.color} rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300`}>
            <span className="text-4xl">{routine.emoji}</span>
          </div>
          <div className="flex-1">
            <h3 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${routine.color}`}>
              {routine.title}
            </h3>
            <p className="text-xs text-slate-400 mt-1">Personalized care plan for your skin</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          {routine.steps.map((step, idx) => (
            <div
              key={idx}
              className="group relative"
            >
              {/* Timeline connector */}
              {idx < routine.steps.length - 1 && (
                <div className="absolute left-7 top-16 w-0.5 h-full bg-gradient-to-b from-slate-600 to-transparent"></div>
              )}

              {/* Step Card */}
              <div
                className={`relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all duration-300 cursor-pointer ${expanded === idx ? 'shadow-xl' : 'hover:shadow-lg'}`}
                onClick={() => setExpanded(expanded === idx ? null : idx)}
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.timeColor} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                {/* Header */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Time Icon */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${step.timeColor} rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      <span className="text-3xl">{step.icon}</span>
                    </div>

                    {/* Time Label */}
                    <div>
                      <h4 className={`text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${step.timeColor}`}>
                        {step.time}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">{step.tasks.length} steps</p>
                    </div>
                  </div>

                  {/* Expand Button */}
                  <button
                    className={`w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center transition-all duration-300 ${expanded === idx ? 'rotate-180 bg-slate-700/50' : 'group-hover:bg-slate-700/50'}`}
                  >
                    <svg
                      className="w-5 h-5 text-slate-400 group-hover:text-slate-200 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {/* Expandable Tasks */}
                <div className={`overflow-hidden transition-all duration-500 ${expanded === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-5 pb-5 pt-2 border-t border-slate-700/30">
                    <ul className="space-y-3 mt-3">
                      {step.tasks.map((task, taskIdx) => {
                        const taskKey = `${idx}-${taskIdx}`
                        const isChecked = checkedTasks[taskKey]

                        return (
                          <li
                            key={taskIdx}
                            className="group/task flex items-start gap-3 p-3 rounded-lg hover:bg-slate-800/40 transition-all duration-200 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleTask(idx, taskIdx)
                            }}
                          >
                            {/* Custom Checkbox */}
                            <div className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 ${isChecked ? `bg-gradient-to-br ${step.timeColor} border-transparent` : 'border-slate-600 group-hover/task:border-slate-500'}`}>
                              {isChecked && (
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>

                            {/* Task Text */}
                            <span className={`text-sm leading-relaxed flex-1 transition-all duration-300 ${isChecked ? 'text-slate-500 line-through' : 'text-slate-300 group-hover/task:text-slate-200'}`}>
                              {task}
                            </span>
                          </li>
                        )
                      })}
                    </ul>

                    {/* Progress Indicator */}
                    <div className="mt-4 pt-4 border-t border-slate-700/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-slate-400 font-medium">Progress</span>
                        <span className="text-xs text-slate-400 font-medium">
                          {Object.keys(checkedTasks).filter(key => key.startsWith(`${idx}-`) && checkedTasks[key]).length} / {step.tasks.length}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${step.timeColor} rounded-full transition-all duration-500`}
                          style={{ width: `${(Object.keys(checkedTasks).filter(key => key.startsWith(`${idx}-`) && checkedTasks[key]).length / step.tasks.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30">
          <div className="flex items-start gap-3">
            <span className="text-xl">💡</span>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300">Note:</strong> This routine is a general guideline. Always consult with a dermatologist for personalized advice and treatment plans.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
