import React, { useState } from 'react'
import { getHistory, calculateSeverityTrend, getRecentTrend } from '../utils/storage'
import { getRecommendationsFor, getAllRecommendations } from '../data/recommendations'
import { t } from '../data/languages'
import HealthScoreDashboard from './HealthScoreDashboard'
import SkinCareRoutine from './SkinCareRoutine'
import DailyWellnessTips from './DailyWellnessTips'
import PhotoComparison from './PhotoComparison'
import ExportReport from './ExportReport'

export default function UserDashboard({ language, onNewAnalysis, onViewResult }) {
  const history = getHistory()
  const { trend, status } = calculateSeverityTrend(history)
  const recentTrend = getRecentTrend(history)
  const [activeRecommendation, setActiveRecommendation] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {t('yourDashboard', language)}
        </h2>
        <button className="btn primary small" onClick={onNewAnalysis}>
          + {t('newAnalysis', language)}
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['overview', 'routine', 'wellness', 'comparison', 'export'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <>
          {/* Health Score Dashboard */}
          <HealthScoreDashboard language={language} />

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">{t('totalAnalyses', language)}</div>
              <div className="stat-value">{history.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">{t('severityTrend', language)}</div>
              <div className="stat-value severity" data-status={status.toLowerCase()}>
                {status}
              </div>
              <div className="stat-bar">
                <div className="stat-fill" style={{ width: `${trend}%` }}></div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">{t('lastAnalysis', language)}</div>
              <div className="stat-value small">
                {history.length > 0 ? new Date(history[0].timestamp).toLocaleDateString() : 'None'}
              </div>
            </div>
          </div>

          {/* Mini Trend Chart */}
          {recentTrend.length > 0 && (
            <div className="trend-card">
              <h3>{t('sevenDayTrend', language)}</h3>
              <div className="mini-chart">
                {recentTrend.map((item, idx) => {
                  const severity = item.disease === 'None detected' ? 0 : 30 + Math.random() * 50
                  return (
                    <div key={idx} className="chart-bar" title={`${item.disease}`}>
                      <div className="bar" style={{ height: `${Math.max(20, severity)}%` }}></div>
                      <div className="label">{new Date(item.timestamp).toLocaleDateString().slice(5, 10)}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* History */}
          <div className="history-section">
            <h3>{t('analysisHistory', language)}</h3>
            {history.length === 0 ? (
              <div className="empty-state">
                <p>{t('noAnalysesYet', language)}</p>
              </div>
            ) : (
              <div className="history-list">
                {history.map((item) => (
                  <div key={item.id} className="history-item">
                    <div className="history-main">
                      <div className="history-condition">{item.disease}</div>
                      <div className="history-info">
                        <span className="history-type">{t('skinType', language)}: <strong>{item.skinType}</strong></span>
                        <span className="history-date">{new Date(item.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="history-confidence">
                      <span className="confidence-badge">{item.confidence}</span>
                    </div>
                    <button className="btn ghost tiny" onClick={() => onViewResult(item)}>{t('view', language)}</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="recommendations-section">
            <h3>{t('doctorRecommendations', language)}</h3>
            <div className="recommendations-grid">
              {getAllRecommendations().map((rec) => (
                <div
                  key={rec.id}
                  className="rec-card"
                  onClick={() => setActiveRecommendation(activeRecommendation === rec.id ? null : rec.id)}
                >
                  <div className="rec-title">{rec.title}</div>
                  <div className="rec-condition">{rec.condition}</div>
                  {activeRecommendation === rec.id && (
                    <div className="rec-tips">
                      {rec.tips.map((tip, idx) => (
                        <div key={idx} className="tip">• {tip}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'routine' && (
        <>
          <h3 className="text-2xl font-bold text-cyan-300 mb-4">Personalized Skincare Routines</h3>
          {history.length === 0 ? (
            <div className="bg-slate-800/50 rounded-lg p-6 text-center text-slate-400">
              <p>Complete an analysis to get personalized recommendations</p>
            </div>
          ) : (
            <SkinCareRoutine language={language} disease={history[0].disease} />
          )}
        </>
      )}

      {activeTab === 'wellness' && (
        <>
          <h3 className="text-2xl font-bold text-cyan-300 mb-4">Wellness & Health</h3>
          <DailyWellnessTips language={language} />
        </>
      )}

      {activeTab === 'comparison' && (
        <>
          <h3 className="text-2xl font-bold text-cyan-300 mb-4">Track Your Progress</h3>
          <PhotoComparison language={language} />
        </>
      )}

      {activeTab === 'export' && (
        <>
          <h3 className="text-2xl font-bold text-cyan-300 mb-4">Reports & Data</h3>
          <ExportReport language={language} />
        </>
      )}

      {/* Clinical Disclaimer */}
      <div className="disclaimer">
        <strong>{t('disclaimerPrefix', language)}</strong> {t('prototypeDemoNote', language)}
      </div>
    </div>
  )
}
