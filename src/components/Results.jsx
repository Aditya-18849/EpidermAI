import React from 'react'

export default function Results({ result, onBack }) {
  return (
    <div className="results-card">
      <h2>Analysis Results</h2>
      <div className="result-grid">
        <div className="result-item">
          <div className="label">Skin Type</div>
          <div className="value">{result.skinType}</div>
        </div>
        <div className="result-item">
          <div className="label">Possible Condition</div>
          <div className="value">{result.disease}</div>
        </div>
        <div className="result-item">
          <div className="label">Confidence</div>
          <div className="value">{result.confidence}</div>
        </div>
      </div>

      <div className="explain">
        <strong>Note:</strong> This is a prototype demo. For clinical advice, consult a dermatologist. The results are simulated unless connected to a real model/backend.
      </div>

      <div className="actions">
        <button className="btn primary" onClick={onBack}>Analyze Another</button>
        <button className="btn ghost" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(result, null, 2)) }}>Copy JSON</button>
      </div>
    </div>
  )
}
