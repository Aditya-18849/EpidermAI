import React, { useState } from 'react'

export default function Login({ onLogin }) {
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
        <h2>Welcome to EpidermAI</h2>
        <p className="muted">Advanced AI-powered skin analysis — no data leaves your device</p>
        <form onSubmit={submit}>
          <label className="field">Username
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Your name" />
          </label>
          <label className="field">Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          </label>

          <div className="actions">
            <button className="btn primary" type="submit">Sign In</button>
            <button className="btn ghost" type="button" onClick={() => { setUsername('guest'); submit() }}>Continue as Guest</button>
          </div>
        </form>
      </div>
    </div>
  )
}
