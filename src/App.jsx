import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import CameraUpload from './components/CameraUpload'
import Results from './components/Results'
import UserDashboard from './components/UserDashboard'
import SkinProgressTracker from './components/SkinProgressTracker'
import DiseaseInfoPage from './components/DiseaseInfoPage'
import LanguageSelector from './components/LanguageSelector'
import { t } from './data/languages'

export default function App() {
  const [user, setUser] = useState(null)
  const [result, setResult] = useState(null)
  const [view, setView] = useState('camera') // 'camera', 'dashboard', 'results', 'progress', 'diseaseinfo'
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('epidermai_language') || 'en'
  })
  const [viewHistory, setViewHistory] = useState(['camera']) // Track navigation history for back button

  useEffect(() => {
    const saved = localStorage.getItem('epidermai_user')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  // Save language preference
  useEffect(() => {
    localStorage.setItem('epidermai_language', language)
  }, [language])

  // Debug log
  useEffect(() => {
    console.log('Current view:', view, '| User:', user?.username || 'none', '| Result:', result ? 'yes' : 'no')
  }, [view, user, result])

  // Track view changes in history
  useEffect(() => {
    setViewHistory(prev => {
      if (prev[prev.length - 1] !== view) {
        return [...prev, view]
      }
      return prev
    })
  }, [view])

  // Handle back navigation
  const goBack = () => {
    setViewHistory(prev => {
      if (prev.length > 1) {
        const newHistory = prev.slice(0, -1)
        const previousView = newHistory[newHistory.length - 1]
        
        // Clear appropriate state based on where we're going
        if (previousView === 'camera') {
          setResult(null)
        }
        if (previousView === 'results' && view === 'diseaseinfo') {
          // Keep result when going back from disease info to results
        } else if (previousView === 'camera' || previousView === 'dashboard') {
          setResult(null)
        }
        
        setView(previousView)
        return newHistory
      }
      return prev
    })
  }

  // Check if back button should be shown
  const canGoBack = viewHistory.length > 1

  if (!user) return <Login onLogin={(u) => setUser(u)} language={language} onLanguageChange={setLanguage} />

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          {/* Back button */}
          {canGoBack && (
            <button 
              className="back-btn" 
              onClick={goBack}
              title={t('goBack', language) || 'Go Back'}
              aria-label="Go back"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
          )}
          <h1>{t('appTitle', language)}</h1>
          <div className="tag">{t('appTagline', language)}</div>
        </div>
        <div className="user-info">
          {/* Always show camera/analyzer toggle */}
          <button 
            className="nav-btn" 
            onClick={() => setView(view === 'camera' ? 'dashboard' : 'camera')}
          >
            {view === 'camera' ? t('dashboard', language) : t('analyzer', language)}
          </button>
          
          {/* Show progress button when on dashboard */}
          {view === 'dashboard' && (
            <button 
              className="nav-btn" 
              onClick={() => setView('progress')}
            >
              {t('progress', language)}
            </button>
          )}
          
          <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
          <span>{t('loggedInAs', language)} <strong>{user.username}</strong></span>
        </div>
      </header>

      <main className="app-main">
        {view === 'camera' && !result && (
          <CameraUpload 
            user={user} 
            language={language}
            onResult={(r) => { setResult(r); setView('results') }}
            onDashboard={() => setView('dashboard')}
          />
        )}
        {view === 'results' && result && (
          <Results 
            result={result}
            language={language}
            onBack={() => { setResult(null); setView('camera') }}
            onViewDiseaseInfo={() => setView('diseaseinfo')}
          />
        )}
        {view === 'diseaseinfo' && result && (
          <DiseaseInfoPage 
            result={result}
            language={language}
            onBack={() => setView('results')}
          />
        )}
        {view === 'dashboard' && (
          <UserDashboard 
            language={language}
            onNewAnalysis={() => { setView('camera'); setResult(null) }}
            onViewResult={(item) => { setResult(item); setView('results') }}
          />
        )}
        {view === 'progress' && (
          <SkinProgressTracker 
            language={language}
            onBack={() => setView('dashboard')}
          />
        )}
      </main>

      <footer className="app-footer">© EpidermAI — Powered by AI</footer>
    </div>
  )
}
