import React, { useState } from 'react'
import { getHistory } from '../utils/storage'
import { t } from '../data/languages'

export default function SkinProgressTracker({ language, onBack }) {
  const [selectedImages, setSelectedImages] = useState({})
  const history = getHistory()

  // Group history by disease for tracking
  const progressByCondition = {}
  history.forEach(entry => {
    const condition = entry.disease || 'Unknown'
    if (!progressByCondition[condition]) {
      progressByCondition[condition] = []
    }
    progressByCondition[condition].push(entry)
  })

  const toggleImageSelection = (id) => {
    setSelectedImages(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString)
    const now = new Date()
    const diff = now - date
    
    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="progress-tracker">
      <div className="tracker-header">
        <h2>📈 {t('skinProgressTracker', language)}</h2>
        <p className="muted">{t('trackYourSkin', language)}</p>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>{t('noAnalysisHistory', language)}</h3>
          <p>{t('startAnalyzing', language)}</p>
        </div>
      ) : (
        <>
          {/* Timeline View */}
          <div className="timeline-section">
            <h3>{t('recentAnalysesTimeline', language)}</h3>
            <div className="timeline">
              {history.slice(0, 10).map((entry, idx) => (
                <div key={entry.id} className="timeline-item">
                  <div className="timeline-marker">
                    <div className={`marker-dot ${entry.disease === 'None detected' ? 'good' : 'alert'}`}></div>
                    {idx < history.length - 1 && <div className="marker-line"></div>}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-date">{formatDate(entry.timestamp)}</div>
                    <div className="timeline-info">
                      <span className="disease-badge">{entry.disease}</span>
                      <span className="skin-type-badge">{entry.skinType}</span>
                      <span className="confidence-badge">{entry.confidence}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Condition Progress Cards */}
          <div className="progress-cards-section">
            <h3>{t('progressByCondition', language)}</h3>
            <div className="progress-grid">
              {Object.entries(progressByCondition).map(([condition, entries]) => {
                const severity = condition === 'None detected' ? 'Good' : 
                                 condition === 'Acne' ? 'Moderate' :
                                 condition === 'Eczema' ? 'Concern' :
                                 condition === 'Psoriasis' ? 'Concern' :
                                 'High Alert'
                
                return (
                  <div key={condition} className="progress-card">
                    <div className="card-header">
                      <h4>{condition}</h4>
                      <span className={`severity-badge ${severity.toLowerCase()}`}>{severity}</span>
                    </div>
                    <div className="card-stats">
                      <div className="stat">
                        <span className="stat-label">{t('totalAnalysesCount', language)}</span>
                        <span className="stat-value">{entries.length}</span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">{t('latestStatus', language)}</span>
                        <span className="stat-value">{formatDate(entries[0].timestamp)}</span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">{t('analysisDate', language)}</span>
                        <span className="stat-value">{formatDate(entries[entries.length - 1].timestamp)}</span>
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div className="bar-fill"></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Statistics Summary */}
          <div className="stats-summary">
            <h3>{t('summaryStatistics', language)}</h3>
            <div className="summary-grid">
              <div className="summary-card">
                <div className="summary-icon">📊</div>
                <div className="summary-label">{t('totalAnalysesCount', language)}</div>
                <div className="summary-value">{history.length}</div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">📅</div>
                <div className="summary-label">{t('dateRange', language)}</div>
                <div className="summary-value">
                  {history.length > 0 ? `${history.length} days` : 'N/A'}
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">✨</div>
                <div className="summary-label">{t('latestStatus', language)}</div>
                <div className="summary-value">{history[0]?.disease || 'No data'}</div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="actions">
        <button className="btn primary" onClick={onBack}>← {t('back', language)}</button>
      </div>
    </div>
  )
}
