import React from 'react'
import { t } from '../data/languages'

export default function Results({ result, language, onBack, onViewDiseaseInfo }) {
  return (
    <div className="results-card">
      <h2>{t('analysisResults', language)}</h2>
      <div className="result-grid">
        <div className="result-item">
          <div className="label">{t('skinType', language)}</div>
          <div className="value">{result.skinType}</div>
        </div>
        <div className="result-item">
          <div className="label">{t('possibleCondition', language)}</div>
          <div className="value">{result.disease}</div>
        </div>
        <div className="result-item">
          <div className="label">{t('confidence', language)}</div>
          <div className="value">{result.confidence}%</div>
        </div>
      </div>

      <div className="explain">
        <strong>{t('note', language)}:</strong> {t('demoNote', language)}
      </div>

      <div className="actions">
        <button className="btn primary" onClick={onViewDiseaseInfo}>{t('learnMore', language)}</button>
        <button className="btn secondary" onClick={onBack}>{t('analyzeAnother', language)}</button>
        <button className="btn ghost" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(result, null, 2)) }}>{t('copyJSON', language)}</button>
      </div>
    </div>
  )
}
