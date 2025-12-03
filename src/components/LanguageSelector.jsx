import React from 'react'
import { languages } from '../data/languages'

export default function LanguageSelector({ currentLanguage, onLanguageChange }) {
  return (
    <div className="language-selector">
      <label htmlFor="lang-select" className="lang-label">🌐</label>
      <select 
        id="lang-select"
        className="lang-select" 
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
      >
        {Object.entries(languages).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
