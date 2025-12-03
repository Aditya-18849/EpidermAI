import React, { useState } from 'react';
import { 
  ArrowLeft, ShieldCheck, AlertTriangle, Activity, 
  Thermometer, Calendar, ChevronDown, CheckCircle2, 
  XCircle, Stethoscope, Info 
} from 'lucide-react';
import { t } from '../data/languages';

// --- Improved Database with specific visual themes ---
const diseaseDatabase = {
  'None detected': {
    title: 'Healthy Skin',
    severity: 'Good',
    theme: 'emerald', // color key
    description: 'Your skin appears to be in healthy condition with no signs of active dermatological issues.',
    symptoms: ['Clear complexion', 'No visible inflammation', 'Even texture'],
    causes: ['Genetics', 'Good skincare routine', 'Healthy lifestyle'],
    treatment: ['Maintain current routine', 'Daily SPF 30+', 'Hydration'],
    prevention: ['Regular cleansing', 'UV protection', 'Antioxidant-rich diet'],
    whenToSeeDoctor: 'Continue annual skin check-ups.'
  },
  'Acne': {
    title: 'Acne Vulgaris',
    severity: 'Moderate',
    theme: 'yellow',
    description: 'A common condition where pores become clogged with dead skin cells, sebum, and bacteria.',
    symptoms: ['Whiteheads/Blackheads', 'Red bumps (papules)', 'Painful cysts'],
    causes: ['Excess oil production', 'Bacteria', 'Hormonal fluctuations'],
    treatment: ['Salicylic acid cleanser', 'Benzoyl peroxide', 'Topical retinoids'],
    prevention: ['Non-comedogenic products', 'Change pillowcases', 'Dietary awareness'],
    whenToSeeDoctor: 'If over-the-counter treatments fail after 8 weeks.'
  },
  'Eczema': {
    title: 'Atopic Dermatitis (Eczema)',
    severity: 'Concern',
    theme: 'orange',
    description: 'A chronic condition making skin red and itchy. It is common in children but can occur at any age.',
    symptoms: ['Intense itching', 'Dry patches', 'Inflammation', 'Rough skin'],
    causes: ['Immune system overreaction', 'Genetics', 'Environmental triggers'],
    treatment: ['Fragrance-free moisturizers', 'Cortisone creams', 'Antihistamines'],
    prevention: ['Lukewarm showers', 'Gentle soaps', 'Cotton clothing'],
    whenToSeeDoctor: 'If signs of infection (yellow crust, heat) appear.'
  },
  'Psoriasis': {
    title: 'Psoriasis',
    severity: 'Concern',
    theme: 'orange',
    description: 'An autoimmune disease that speeds up the growth cycle of skin cells, causing scaling.',
    symptoms: ['Red patches', 'Silvery scales', 'Dry/Cracked skin', 'Itching'],
    causes: ['Immune system factors', 'Stress', 'Cold weather', 'Infections'],
    treatment: ['Topical corticosteroids', 'Vitamin D analogues', 'Light therapy'],
    prevention: ['Stress management', 'Avoid skin injury', 'Moisturize daily'],
    whenToSeeDoctor: 'If joint pain or stiffness occurs (Psoriatic Arthritis).'
  },
  'Suspicious lesion': {
    title: 'Suspicious Lesion',
    severity: 'High Alert',
    theme: 'red',
    description: 'An irregular skin change that requires immediate professional dermoscopy to rule out malignancy.',
    symptoms: ['Asymmetry', 'Irregular borders', 'Color variation', 'Growing size'],
    causes: ['UV Radiation', 'History of sunburns', 'Fair skin', 'Genetics'],
    treatment: ['URGENT: Dermatologist visit', 'Biopsy', 'Excision'],
    prevention: ['Strict sun avoidance', 'Protective clothing', 'Monthly self-exams'],
    whenToSeeDoctor: 'IMMEDIATELY. Do not delay professional evaluation.'
  }
};

// --- Helper for Dynamic Styling ---
const getThemeStyles = (theme) => {
  const styles = {
    emerald: {
      bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400', 
      badge: 'bg-emerald-500/20 text-emerald-300', icon: ShieldCheck
    },
    yellow: {
      bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', 
      badge: 'bg-yellow-500/20 text-yellow-300', icon: Activity
    },
    orange: {
      bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400', 
      badge: 'bg-orange-500/20 text-orange-300', icon: AlertTriangle
    },
    red: {
      bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', 
      badge: 'bg-red-500/20 text-red-300', icon: AlertTriangle
    },
  };
  return styles[theme] || styles.emerald;
};

export default function DiseaseInfoPage({ result, language, onBack }) {
  const [expandedSection, setExpandedSection] = useState('treatment'); // Open treatment by default
  
  const diseaseKey = result?.disease || 'None detected';
  const info = diseaseDatabase[diseaseKey] || diseaseDatabase['None detected'];
  const theme = getThemeStyles(info.theme);
  const Icon = theme.icon;

  const toggleSection = (id) => setExpandedSection(expandedSection === id ? null : id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-10">
      
      {/* --- Top Navigation --- */}
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium text-sm">{t('back', language)}</span>
        </button>
      </div>

      <div className="max-w-xl mx-auto px-4 pt-6 space-y-6">
        
        {/* --- Hero: Diagnosis Card --- */}
        <div className={`relative overflow-hidden rounded-3xl border ${theme.border} ${theme.bg} p-6 transition-all duration-500`}>
          {/* Background Glow */}
          <div className={`absolute -right-10 -top-10 w-40 h-40 ${theme.bg.replace('/10', '/20')} rounded-full blur-3xl`}></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${theme.badge}`}>
                {t(info.severity.toLowerCase(), language) || info.severity}
              </span>
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono">
                <Calendar size={12} />
                {new Date(result.analyzedAt || Date.now()).toLocaleDateString()}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className={`p-3 rounded-2xl ${theme.bg} border ${theme.border}`}>
                <Icon size={32} className={theme.text} strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white leading-tight">{info.title}</h1>
                <p className="text-slate-400 text-sm mt-1 line-clamp-2">{info.description}</p>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{t('confidence', language)}</p>
                  <p className={`text-lg font-bold ${theme.text}`}>{result.confidence}%</p>
                </div>
                {/* Simple Circular Progress SVG */}
                <div className="relative w-10 h-10">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path className="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                    <path className={theme.text} strokeDasharray={`${result.confidence}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  </svg>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/50">
                <p className="text-[10px] text-slate-500 uppercase font-bold">{t('skinType', language)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Thermometer size={16} className="text-slate-400" />
                  <p className="text-sm font-semibold text-slate-200">{result.skinType || 'Unknown'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Accordion Sections --- */}
        <div className="space-y-3">
          
          {/* Symptoms Section */}
          <AccordionItem 
            id="symptoms" 
            title={t('symptoms', language)} 
            isOpen={expandedSection === 'symptoms'} 
            onClick={() => toggleSection('symptoms')}
            icon={<Activity size={18} />}
          >
            <ul className="space-y-2">
              {info.symptoms.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${theme.bg.replace('10', '100')} flex-shrink-0`}></div>
                  {s}
                </li>
              ))}
            </ul>
          </AccordionItem>

          {/* Treatment Section (Highlighted) */}
          <AccordionItem 
            id="treatment" 
            title={t('treatments', language)} 
            isOpen={expandedSection === 'treatment'} 
            onClick={() => toggleSection('treatment')}
            icon={<CheckCircle2 size={18} />}
            highlight
          >
            <div className="space-y-3">
              {info.treatment.map((t, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                  <div className="p-1.5 bg-emerald-500/20 rounded-full text-emerald-400">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-sm text-slate-200">{t}</span>
                </div>
              ))}
            </div>
          </AccordionItem>

          {/* Causes & Prevention Grouped */}
          <AccordionItem 
            id="causes" 
            title={`${t('causes', language)} & ${t('prevention', language)}`} 
            isOpen={expandedSection === 'causes'} 
            onClick={() => toggleSection('causes')}
            icon={<Info size={18} />}
          >
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">{t('causes', language)}</h4>
                <div className="flex flex-wrap gap-2">
                  {info.causes.map((c, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 border border-slate-700">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">{t('prevention', language)}</h4>
                <ul className="space-y-2">
                  {info.prevention.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <ShieldCheck size={14} className="mt-0.5 text-slate-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AccordionItem>
        </div>

        {/* --- Doctor Alert Card --- */}
        <div className={`rounded-2xl border p-4 flex items-start gap-4 ${info.severity === 'High Alert' ? 'bg-red-500/10 border-red-500/30' : 'bg-slate-900 border-slate-800'}`}>
          <div className={`p-2 rounded-xl ${info.severity === 'High Alert' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-400'}`}>
            <Stethoscope size={24} />
          </div>
          <div>
            <h3 className={`font-bold text-sm mb-1 ${info.severity === 'High Alert' ? 'text-red-200' : 'text-slate-200'}`}>
              {t('whenToSeeDr', language)}
            </h3>
            <p className={`text-sm leading-relaxed ${info.severity === 'High Alert' ? 'text-red-300/80' : 'text-slate-400'}`}>
              {info.whenToSeeDoctor}
            </p>
          </div>
        </div>

        {/* --- Disclaimer --- */}
        <p className="text-[10px] text-slate-600 text-center leading-relaxed px-4 pt-4">
          {t('disclaimer', language)}: {t('medicalDisclaimer', language)}
        </p>

      </div>
    </div>
  );
}

// Sub-component for cleaner code
function AccordionItem({ id, title, isOpen, onClick, children, icon, highlight = false }) {
  return (
    <div className={`overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen ? 'bg-slate-900 border-slate-700 shadow-lg' : 'bg-slate-900/30 border-slate-800 hover:border-slate-700'}`}>
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center gap-3">
          <span className={`${isOpen || highlight ? 'text-slate-200' : 'text-slate-500'}`}>{icon}</span>
          <span className={`font-semibold text-sm ${isOpen ? 'text-white' : 'text-slate-300'}`}>{title}</span>
        </div>
        <ChevronDown size={16} className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <div 
        className={`transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-4 pt-0 border-t border-slate-800/50 mt-1">
          {children}
        </div>
      </div>
    </div>
  );
}