import React, { useState } from 'react'
import { t } from '../data/languages'

export default function UploadGuidelines({ language, onClose }) {
  const [activeTab, setActiveTab] = useState('requirements')

  const guidelines = {
    requirements: [
      { title: 'Image Quality', description: 'Use clear, well-lit photos with good resolution', icon: '📸' },
      { title: 'Lighting', description: 'Natural daylight is best. Avoid harsh shadows and glare', icon: '💡' },
      { title: 'Focus', description: 'Ensure the affected skin area is sharp and in focus', icon: '🎯' },
      { title: 'Angle', description: 'Take photos straight-on for flat skin areas, or at slight angles for texture', icon: '📐' },
      { title: 'Size', description: 'Fill at least 60% of the frame with the skin area to analyze', icon: '📏' },
      { title: 'Background', description: 'Use neutral backgrounds to minimize distractions', icon: '🔲' }
    ],
    dos: [
      'Take multiple photos from different angles',
      'Ensure skin is clean and makeup-free (if analyzing acne)',
      'Take photos in morning light for consistency',
      'Compare with previous photos in timeline',
      'Document changes over time for better tracking',
      'Use good quality camera or smartphone camera',
      'Avoid filters or editing apps before upload',
      'Include surrounding skin for context'
    ],
    donts: [
      'Do NOT use heavily filtered or edited photos',
      'Avoid extreme close-ups that lose context',
      'Don\'t use low resolution or blurry images',
      'Avoid artificial lighting that creates color shifts',
      'Don\'t include personal identifiable information',
      'Avoid photos taken through screens or windows',
      'Don\'t apply makeup or lotions before analysis',
      'Avoid inconsistent lighting between photos'
    ],
    tips: [
      {
        title: 'Best Time to Capture',
        description: 'Early morning after cleansing provides baseline condition without environmental factors'
      },
      {
        title: 'Consistency Matters',
        description: 'For progress tracking, use the same location, lighting, and time of day'
      },
      {
        title: 'Multiple Angles',
        description: 'Capture front view, side angles, and close-ups to get comprehensive analysis'
      },
      {
        title: 'Reference Scale',
        description: 'Optional: Include a coin or ruler in frame for size reference'
      },
      {
        title: 'Document History',
        description: 'Keep originals of all photos for comparison and medical records'
      },
      {
        title: 'Medical Follow-up',
        description: 'Share your timeline with a dermatologist for professional assessment'
      }
    ]
  }

  return (
    <div className="upload-guidelines-modal">
      <div className="guidelines-header">
        <h2>{t('uploadGuidelinesTitle', language)}</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="guidelines-tabs">
        <button 
          className={`tab ${activeTab === 'requirements' ? 'active' : ''}`}
          onClick={() => setActiveTab('requirements')}
        >
          {t('requirements', language)}
        </button>
        <button 
          className={`tab ${activeTab === 'dos' ? 'active' : ''}`}
          onClick={() => setActiveTab('dos')}
        >
          {t('dosDonts', language)}
        </button>
        <button 
          className={`tab ${activeTab === 'tips' ? 'active' : ''}`}
          onClick={() => setActiveTab('tips')}
        >
          {t('proTips', language)}
        </button>
      </div>

      <div className="guidelines-content">
        {activeTab === 'requirements' && (
          <div className="requirements-grid">
            {guidelines.requirements.map((req, idx) => (
              <div key={idx} className="requirement-card">
                <div className="req-icon">{req.icon}</div>
                <h4>{req.title}</h4>
                <p>{req.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'dos' && (
          <div className="dos-donts">
            <div className="dos-column">
              <h3>{t('dos', language)}</h3>
              <ul className="do-list">
                {guidelines.dos.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="donts-column">
              <h3>{t('donts', language)}</h3>
              <ul className="dont-list">
                {guidelines.donts.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="tips-grid">
            {guidelines.tips.map((tip, idx) => (
              <div key={idx} className="tip-card">
                <h4>💡 {tip.title}</h4>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="guidelines-footer">
        <p className="small-note">
          {t('guidelinesNote', language)}
        </p>
      </div>

      <button className="btn primary" onClick={onClose}>{t('gotIt', language)}</button>
    </div>
  )
}
