import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext.jsx'
import Logo from '../components/Logo.jsx'
import Icon from '../components/Icon.jsx'
import Signup from './Signup.jsx'

export default function Login() {
  const { login } = useApp()
  const [mode, setMode] = useState('landing') // landing | signin | signup
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const res = login(username)
    if (!res?.ok) setError(res?.error || "Connexion impossible")
  }

  if (mode === 'signup') return <Signup onCancel={() => setMode('landing')} />

  if (mode === 'landing') {
    return (
      <div className="min-h-screen court-bg flex flex-col safe-top safe-bottom">
        <div className="flex-1 flex flex-col px-6 pt-14 pb-8">
          <div className="mb-12">
            <Logo size={40} withText={false} />
          </div>

          <div className="mb-8">
            <h1 className="display" style={{ fontSize: 38, lineHeight: 1.05 }}>
              <span className="accent-word">EVERY</span>{' '}
              <span style={{ color: 'white', fontStyle: 'italic' }}>BET</span>
            </h1>
            <h1 className="display" style={{ fontSize: 38, lineHeight: 1.05, color: 'white', fontStyle: 'italic' }}>
              HIDES A TRUTH.
            </h1>
            <h1 className="display" style={{ fontSize: 38, lineHeight: 1.05, color: 'white', fontStyle: 'italic', marginTop: 10 }}>
              JOIN THOSE
            </h1>
            <h1 className="display" style={{ fontSize: 38, lineHeight: 1.05, color: 'white', fontStyle: 'italic' }}>
              WHO HOLD IT.
            </h1>
          </div>

          <div className="flex-1" />

          <div className="space-y-3">
            <button onClick={() => setMode('signup')} className="btn-primary">
              Créer un compte
            </button>
            <button onClick={() => setMode('signin')} className="btn-ghost w-full">
              J'ai déjà un compte
            </button>
          </div>
        </div>
      </div>
    )
  }

  // mode signin
  return (
    <div className="min-h-screen court-bg flex flex-col safe-top safe-bottom">
      <div className="flex items-center px-5 pt-4 h-14">
        <button
          onClick={() => setMode('landing')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--ink-800)', border: 'none', cursor: 'pointer' }}
        >
          <Icon name="chevron_left" size={18} />
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-6 pb-8">
        <div className="mb-8">
          <Logo size={32} withText={false} />
        </div>

        <h1 className="display mb-2" style={{ fontSize: 30 }}>
          <span className="accent-word">RAVI</span>{' '}
          <span style={{ color: 'white', fontStyle: 'italic' }}>DE TE</span>
          <br />
          <span style={{ color: 'white', fontStyle: 'italic' }}>RETROUVER.</span>
        </h1>
        <p className="body mb-8" style={{ color: 'var(--fg-2)' }}>
          Entre ton username pour accéder à tes stats.
        </p>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="field-label">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError('') }}
              placeholder="ton_username"
              autoFocus
              autoComplete="username"
              style={{ fontWeight: 600 }}
            />
          </div>

          {error && (
            <div className="caption" style={{ color: 'var(--loss-400)' }}>{error}</div>
          )}

          <button type="submit" disabled={!username.trim()} className="btn-primary">
            Se connecter
          </button>
        </form>

        <div className="flex-1" />

        <div className="text-center body">
          Pas encore de compte ?{' '}
          <button
            type="button"
            onClick={() => setMode('signup')}
            style={{ color: 'var(--blue-500)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontWeight: 700 }}
          >
            Créer un compte
          </button>
        </div>
      </div>
    </div>
  )
}
