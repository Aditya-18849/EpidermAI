import React, { useState } from 'react'
import { getHistory, calculateSeverityTrend, getRecentTrend } from '../utils/storage'
import { getRecommendationsFor, getAllRecommendations } from '../data/recommendations'

export default function UserDashboard({ onNewAnalysis, onViewResult }) {
  const history = getHistory()
  const { trend, status } = calculateSeverityTrend(history)
  const recentTrend = getRecentTrend(history)
  const [activeRecommendation, setActiveRecommendation] = useState(null)

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h2>Your Dashboard</h2>
        <button className="btn primary small" onClick={onNewAnalysis}>+ New Analysis</button>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Analyses</div>
          <div className="stat-value">{history.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Severity Trend</div>
          <div className="stat-value severity" data-status={status.toLowerCase()}>
            {status}
          </div>
          <div className="stat-bar">
            <div className="stat-fill" style={{ width: `${trend}%` }}></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Last Analysis</div>
          <div className="stat-value small">
            {history.length > 0 ? new Date(history[0].timestamp).toLocaleDateString() : 'None'}
          </div>
        </div>
      </div>

      {/* Mini Trend Chart */}
      {recentTrend.length > 0 && (
        <div className="trend-card">
          <h3>7-Day Trend</h3>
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
        <h3>Analysis History</h3>
        {history.length === 0 ? (
          <div className="empty-state">
            <p>No analyses yet. Start by taking or uploading a skin image.</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-main">
                  <div className="history-condition">{item.disease}</div>
                  <div className="history-info">
                    <span className="history-type">Skin Type: <strong>{item.skinType}</strong></span>
                    <span className="history-date">{new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                </div>
                <div className="history-confidence">
                  <span className="confidence-badge">{item.confidence}</span>
                </div>
                <button className="btn ghost tiny" onClick={() => onViewResult(item)}>View</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="recommendations-section">
        <h3>Doctor Recommendations & Health Tips</h3>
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

      {/* Clinical Disclaimer */}
      <div className="disclaimer">
        <strong>⚠️ Disclaimer:</strong> This is a prototype for demonstration purposes only. Results are simulated
        and should not be used for clinical diagnosis. Always consult a qualified dermatologist for medical advice.
      </div>
    </div>
  )
}
