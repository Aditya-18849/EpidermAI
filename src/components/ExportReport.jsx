import React, { useState } from 'react'
import { getHistory } from '../utils/storage'
import { t } from '../data/languages'

export default function ExportReport({ language }) {
  const [isExporting, setIsExporting] = useState(false)
  const history = getHistory()

  const generatePDFContent = () => {
    const content = `
EpidermAI - SKIN ANALYSIS REPORT
Generated: ${new Date().toLocaleString()}

=== ANALYSIS SUMMARY ===
Total Analyses: ${history.length}
Period: Last ${Math.ceil((Date.now() - (history[history.length - 1]?.timestamp || Date.now())) / (1000 * 60 * 60 * 24))} days

=== RECENT ANALYSES ===
${history.slice(0, 10).map((entry, idx) => `
${idx + 1}. ${new Date(entry.timestamp).toLocaleString()}
   Condition: ${entry.disease}
   Skin Type: ${entry.skinType}
   Confidence: ${entry.confidence}%
`).join('')}

=== HEALTH TRENDS ===
${(() => {
  const healthy = history.filter(a => a.disease === 'None detected').length
  const percentage = Math.round((healthy / history.length) * 100)
  return `Healthy Days: ${percentage}%\nConcern Areas: ${history.length - healthy}`
})()}

=== RECOMMENDATIONS ===
1. Continue regular skin analysis for tracking
2. Maintain consistent skincare routine
3. Consult dermatologist for persistent issues
4. Document improvements with photos

This report is for personal reference only.
Always consult with a qualified dermatologist for professional advice.
    `
    return content
  }

  const exportAsText = () => {
    const content = generatePDFContent()
    const blob = new Blob([content], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `EpidermAI-Report-${new Date().getTime()}.txt`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const exportAsJSON = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      totalAnalyses: history.length,
      analyses: history,
      healthScore: Math.round((history.filter(a => a.disease === 'None detected').length / history.length) * 100)
    }
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `EpidermAI-Report-${new Date().getTime()}.json`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (history.length === 0) {
    return (
      <div className="w-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 text-center border border-slate-700">
        <span className="text-4xl mb-3 block">📄</span>
        <h3 className="text-lg font-semibold text-slate-400 mb-2">No Data to Export</h3>
        <p className="text-sm text-slate-500">Complete analyses to generate a report</p>
      </div>
    )
  }

  return (
    <div className="w-full bg-gradient-to-br from-emerald-900/30 to-slate-900 rounded-xl p-6 border border-emerald-500/20">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📊</span>
        <h3 className="text-xl font-bold text-emerald-300">Export Report</h3>
      </div>

      <p className="text-sm text-slate-300 mb-4">
        Generate and download your skin analysis report for personal reference or consultation with a dermatologist.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => {
            setIsExporting(true)
            setTimeout(() => {
              exportAsText()
              setIsExporting(false)
            }, 300)
          }}
          disabled={isExporting}
          className="py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <span>📝</span> Text Report
        </button>

        <button
          onClick={() => {
            setIsExporting(true)
            setTimeout(() => {
              exportAsJSON()
              setIsExporting(false)
            }, 300)
          }}
          disabled={isExporting}
          className="py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <span>💾</span> JSON Data
        </button>
      </div>

      <div className="mt-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
        <p className="text-xs text-slate-400">
          <span className="text-cyan-400 font-semibold">Total Analyses:</span> {history.length} • 
          <span className="text-cyan-400 font-semibold ml-2">Healthy Days:</span> {Math.round((history.filter(a => a.disease === 'None detected').length / history.length) * 100)}%
        </p>
      </div>
    </div>
  )
}
