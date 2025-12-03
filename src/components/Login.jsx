import React, { useState } from 'react'
import LanguageSelector from './LanguageSelector'
import { t } from '../data/languages'

export default function Login({ onLogin, language, onLanguageChange }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function submit(e) {
    e && e.preventDefault()
    const user = { username: username.trim() || 'guest' }
    localStorage.setItem('epidermai_user', JSON.stringify(user))
    onLogin(user)
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-lang-selector">
          <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />
        </div>
        <h2>{t('welcomeToEpidermAI', language)}</h2>
        <p className="muted">{t('noDataLeaves', language)}</p>
        <form onSubmit={submit}>
          <label className="field">{t('username', language)}
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder={t('yourName', language)} />
          </label>
          <label className="field">{t('password', language)}
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('password', language)} />
          </label>

          <div className="actions">
            <button className="btn primary" type="submit">{t('signIn', language)}</button>
            <button className="btn ghost" type="button" onClick={() => { setUsername('guest'); submit() }}>{t('continueAsGuest', language)}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
