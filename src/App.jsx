import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import CameraUpload from './components/CameraUpload'
import Results from './components/Results'
import UserDashboard from './components/UserDashboard'

export default function App() {
  const [user, setUser] = useState(null)
  const [result, setResult] = useState(null)
  const [view, setView] = useState('camera') // 'camera', 'dashboard', or 'results'

  useEffect(() => {
    const saved = localStorage.getItem('epidermai_user')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  if (!user) return <Login onLogin={(u) => setUser(u)} />

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <h1>EpidermAI</h1>
          <div className="tag">AI Skin Analyzer</div>
        </div>
        <div className="user-info">
          <button 
            className="nav-btn" 
            onClick={() => setView(view === 'camera' ? 'dashboard' : 'camera')}
          >
            {view === 'camera' ? '📊 Dashboard' : '📸 Analyzer'}
          </button>
          <span>Logged in as <strong>{user.username}</strong></span>
        </div>
      </header>

      <main className="app-main">
        {view === 'camera' && !result && (
          <CameraUpload 
            user={user} 
            onResult={(r) => { setResult(r); setView('results') }}
            onDashboard={() => setView('dashboard')}
          />
        )}
        {view === 'results' && result && (
          <Results 
            result={result} 
            onBack={() => { setResult(null); setView('camera') }}
          />
        )}
        {view === 'dashboard' && (
          <UserDashboard 
            onNewAnalysis={() => { setView('camera'); setResult(null) }}
            onViewResult={(item) => { setResult(item); setView('results') }}
          />
        )}
      </main>

      <footer className="app-footer">© EpidermAI — Powered by AI</footer>
    </div>
  )
}
