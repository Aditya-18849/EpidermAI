import React, { useState } from 'react'
import { t } from '../data/languages'

// Comprehensive disease database
const diseaseDatabase = {
  'None detected': {
    title: 'Healthy Skin',
    icon: '✨',
    severity: 'Good',
    description: 'Your skin appears to be in healthy condition.',
    symptoms: ['Clear complexion', 'No visible inflammation'],
    causes: ['Genetics', 'Good skincare routine', 'Healthy lifestyle'],
    treatment: [
      'Maintain current skincare routine',
      'Use sunscreen daily (SPF 30+)',
      'Stay hydrated',
      'Get sufficient sleep',
      'Manage stress levels'
    ],
    prevention: [
      'Regular skincare (cleanse, tone, moisturize)',
      'Avoid harsh chemicals',
      'Protect from UV exposure',
      'Balanced diet with antioxidants',
      'Regular exercise'
    ],
    whenToSeeDoctor: 'Continue regular skin checks annually'
  },
  'Acne': {
    title: 'Acne',
    icon: '🔴',
    severity: 'Moderate',
    description: 'Acne is a common skin condition where pores become clogged with dead skin cells and sebum.',
    symptoms: [
      'Blackheads or whiteheads',
      'Small red bumps',
      'Painful cysts',
      'Oily skin',
      'Scarring in severe cases'
    ],
    causes: [
      'Excess sebum production',
      'Bacteria (Propionibacterium acnes)',
      'Hormonal changes',
      'Certain medications',
      'Poor skincare habits'
    ],
    treatment: [
      'Benzoyl peroxide wash (2.5-10%)',
      'Salicylic acid products',
      'Retinoids (adapalene, tretinoin)',
      'Topical antibiotics',
      'Oral antibiotics for severe cases',
      'Isotretinoin for severe cystic acne'
    ],
    prevention: [
      'Gentle cleansing twice daily',
      'Use non-comedogenic products',
      'Avoid touching face',
      'Manage stress',
      'Maintain healthy diet',
      'Change pillowcases regularly'
    ],
    whenToSeeDoctor: 'If acne persists after 6-8 weeks of treatment or causes scarring'
  },
  'Eczema': {
    title: 'Eczema (Atopic Dermatitis)',
    icon: '🟠',
    severity: 'Concern',
    description: 'Eczema is a chronic inflammatory skin condition causing itching, redness, and dryness.',
    symptoms: [
      'Intense itching (especially at night)',
      'Red or brownish patches',
      'Small raised bumps',
      'Cracked, swollen skin',
      'Sensitive, inflamed skin'
    ],
    causes: [
      'Genetic predisposition',
      'Immune system dysfunction',
      'Skin barrier defects',
      'Environmental triggers',
      'Allergens and irritants'
    ],
    treatment: [
      'Emollients and moisturizers',
      'Topical corticosteroids',
      'Topical calcineurin inhibitors',
      'Antihistamines',
      'Phototherapy (UV-B or PUVA)',
      'Systemic immunosuppressants'
    ],
    prevention: [
      'Frequent moisturizing',
      'Avoid harsh soaps',
      'Keep skin hydrated',
      'Avoid known triggers',
      'Use fragrance-free products',
      'Manage stress and humidity'
    ],
    whenToSeeDoctor: 'If symptoms are severe, spreading, or not improving with home care'
  },
  'Psoriasis': {
    title: 'Psoriasis',
    icon: '🟡',
    severity: 'Concern',
    description: 'Psoriasis is an autoimmune condition causing rapid skin cell turnover with thickened, scaly patches.',
    symptoms: [
      'Thick, silver-white scaly patches',
      'Red or inflamed areas',
      'Dry, cracked skin',
      'Itching or burning',
      'Joint pain (in some cases)'
    ],
    causes: [
      'Genetic factors',
      'Immune system malfunction',
      'Stress and emotional triggers',
      'Infections (strep throat)',
      'Medications and skin injuries'
    ],
    treatment: [
      'Topical corticosteroids',
      'Vitamin D analogs',
      'Topical retinoids',
      'Coal tar preparations',
      'Phototherapy (UVB or PUVA)',
      'Biologic medications (TNF inhibitors)'
    ],
    prevention: [
      'Manage stress levels',
      'Avoid skin injuries',
      'Treat infections promptly',
      'Limit alcohol consumption',
      'Maintain healthy weight',
      'Protect skin from extreme weather'
    ],
    whenToSeeDoctor: 'For diagnosis confirmation and treatment planning, especially if affecting quality of life'
  },
  'Suspicious lesion': {
    title: 'Suspicious Lesion',
    icon: '⚠️',
    severity: 'High Alert',
    description: 'An irregular lesion detected that requires professional evaluation to rule out skin cancer.',
    symptoms: [
      'Asymmetrical appearance',
      'Irregular borders',
      'Multiple colors',
      'Diameter > 6mm',
      'Recent changes in size/color'
    ],
    causes: [
      'UV exposure',
      'Genetic predisposition',
      'Fair skin',
      'Previous skin damage',
      'Weakened immune system'
    ],
    treatment: [
      '⚠️ REQUIRES IMMEDIATE PROFESSIONAL EVALUATION',
      'Dermatologist examination',
      'Possible biopsy',
      'Surgical removal if needed',
      'Mohs micrographic surgery',
      'Follow-up monitoring'
    ],
    prevention: [
      'Use broad-spectrum sunscreen (SPF 30+)',
      'Wear protective clothing',
      'Avoid peak sun hours',
      'Do monthly self-examinations',
      'Annual dermatologist check',
      'Avoid tanning beds'
    ],
    whenToSeeDoctor: '⚠️ URGENT - Schedule appointment within 1-2 weeks'
  }
}

export default function DiseaseInfoPage({ result, language, onBack }) {
  const [expandedSection, setExpandedSection] = useState(null)
  const disease = result?.disease || 'None detected'
  const info = diseaseDatabase[disease] || diseaseDatabase['None detected']

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="disease-info-page">
      <button className="btn-back-mini" onClick={onBack}>← {t('back', language)}</button>

      {/* Header */}
      <div className="disease-header">
        <div className="disease-icon-large">{info.icon}</div>
        <h1>{info.title}</h1>
        <span className={`disease-severity-badge ${info.severity.toLowerCase()}`}>
          {t(info.severity.toLowerCase(), language) || info.severity}
        </span>
        <p className="disease-description">{info.description}</p>
      </div>

      {/* Analysis Details */}
      <div className="analysis-details-card">
        <h3>{t('analysisResults', language)}</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">{t('possibleCondition', language)}</span>
            <span className="detail-value">{result.disease}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('skinType', language)}</span>
            <span className="detail-value">{result.skinType}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('confidence', language)}</span>
            <span className="detail-value">{result.confidence}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">{t('analysisDate', language)}</span>
            <span className="detail-value">
              {new Date(result.analyzedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Collapsible Sections */}
      <div className="info-sections">
        
        {/* Symptoms */}
        <div className="info-section">
          <button
            className="section-header"
            onClick={() => toggleSection('symptoms')}
          >
            <span className="section-title">{t('symptoms', language)}</span>
            <span className={`toggle-icon ${expandedSection === 'symptoms' ? 'open' : ''}`}>▼</span>
          </button>
          {expandedSection === 'symptoms' && (
            <div className="section-content">
              <ul className="symptom-list">
                {info.symptoms.map((symptom, idx) => (
                  <li key={idx}>✓ {symptom}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Causes */}
        <div className="info-section">
          <button
            className="section-header"
            onClick={() => toggleSection('causes')}
          >
            <span className="section-title">{t('causes', language)}</span>
            <span className={`toggle-icon ${expandedSection === 'causes' ? 'open' : ''}`}>▼</span>
          </button>
          {expandedSection === 'causes' && (
            <div className="section-content">
              <ul className="causes-list">
                {info.causes.map((cause, idx) => (
                  <li key={idx}>• {cause}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Treatment Options */}
        <div className="info-section">
          <button
            className="section-header"
            onClick={() => toggleSection('treatment')}
          >
            <span className="section-title">{t('treatments', language)}</span>
            <span className={`toggle-icon ${expandedSection === 'treatment' ? 'open' : ''}`}>▼</span>
          </button>
          {expandedSection === 'treatment' && (
            <div className="section-content">
              <ol className="treatment-list">
                {info.treatment.map((treatment, idx) => (
                  <li key={idx}>{treatment}</li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Prevention */}
        <div className="info-section">
          <button
            className="section-header"
            onClick={() => toggleSection('prevention')}
          >
            <span className="section-title">{t('prevention', language)}</span>
            <span className={`toggle-icon ${expandedSection === 'prevention' ? 'open' : ''}`}>▼</span>
          </button>
          {expandedSection === 'prevention' && (
            <div className="section-content">
              <ul className="prevention-list">
                {info.prevention.map((step, idx) => (
                  <li key={idx}>→ {step}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* When to See Doctor */}
        <div className="info-section urgent">
          <button
            className="section-header"
            onClick={() => toggleSection('doctor')}
          >
            <span className="section-title">{t('whenToSeeDr', language)}</span>
            <span className={`toggle-icon ${expandedSection === 'doctor' ? 'open' : ''}`}>▼</span>
          </button>
          {expandedSection === 'doctor' && (
            <div className="section-content">
              <div className="doctor-note">{info.whenToSeeDoctor}</div>
            </div>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="info-disclaimer">
        <strong>⚠️ {t('disclaimer', language)}:</strong>
        <p>{t('medicalDisclaimer', language)}</p>
      </div>

      {/* Action Buttons */}
      <div className="actions">
        <button className="btn ghost" onClick={onBack}>← {t('back', language)}</button>
      </div>
    </div>
  )
}
