import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Icon from '../components/Icon.jsx'
import { useApp } from '../contexts/AppContext.jsx'
import { MOCK_USERS } from '../data/mockSocial.js'
import { formatPercent, formatCurrencyPrecise } from '../utils/stats.js'

export default function Friends() {
  const navigate = useNavigate()
  const { user, addFriend, removeFriend } = useApp()
  const [tab, setTab] = useState('mine') // 'mine' | 'discover'
  const [search, setSearch] = useState('')

  const friendUsernames = user?.friends || []

  // On considère les amis comme étant dans MOCK_USERS pour la démo
  const friendsList = useMemo(() => {
    return friendUsernames
      .map(u => MOCK_USERS.find(m => m.username === u))
      .filter(Boolean)
  }, [friendUsernames])

  const discoverList = useMemo(() => {
    let l = MOCK_USERS.filter(u => !friendUsernames.includes(u.username) && u.username !== user?.username)
    if (search.trim()) {
      const q = search.toLowerCase()
      l = l.filter(u => u.username.includes(q) || (u.firstName + ' ' + u.lastName).toLowerCase().includes(q))
    }
    return l
  }, [friendUsernames, search, user])

  return (
    <>
      <TopBar title="Mes amis" />
      <div className="px-5 pt-2 pb-28">
        <div className="segmented mb-5">
          <button onClick={() => setTab('mine')} className={`seg-btn ${tab === 'mine' ? 'active' : ''}`}>
            Mes amis ({friendsList.length})
          </button>
          <button onClick={() => setTab('discover')} className={`seg-btn ${tab === 'discover' ? 'active' : ''}`}>
            Découvrir
          </button>
        </div>

        {tab === 'mine' ? (
          friendsList.length === 0 ? (
            <div className="card p-8 text-center">
              <Icon name="incognito" size={40} color="muted" className="mx-auto mb-3" />
              <h3 className="h3 mb-1">Aucun ami pour l'instant</h3>
              <p className="body mb-4">Ajoute tes premiers amis pour comparer vos stats et rivaliser sainement.</p>
              <button onClick={() => setTab('discover')} className="btn-primary" style={{ width: 'auto', padding: '10px 18px' }}>
                Découvrir des users
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {friendsList.map(f => (
                <UserRow key={f.username} u={f} action="remove" onAction={() => removeFriend(f.username)} onClick={() => navigate(`/profile/${f.username}`)} />
              ))}
            </div>
          )
        ) : (
          <>
            <div className="mb-4">
              <input
                type="text"
                placeholder="Rechercher un user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              {discoverList.map(u => (
                <UserRow key={u.username} u={u} action="add" onAction={() => addFriend(u.username)} onClick={() => navigate(`/profile/${u.username}`)} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

function UserRow({ u, action, onAction, onClick }) {
  return (
    <div className="card p-3 flex items-center gap-3">
      <button
        onClick={onClick}
        className="flex items-center gap-3 flex-1 min-w-0 text-left"
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
      >
        <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: 40, height: 40, background: 'var(--ink-700)', fontSize: 20 }}>
          {u.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="pill-label text-blue" style={{ fontSize: 14 }}>@{u.username}</span>
            {u.verified && <span style={{ color: 'var(--blue-500)', fontSize: 11 }}>✓</span>}
            {u.plan === 'premium' && (
              <span style={{
                fontSize: 9, fontWeight: 800, letterSpacing: '0.1em',
                color: '#1a0f00', background: 'linear-gradient(135deg, #ffe587, #f0c85a)',
                padding: '2px 6px', borderRadius: 4,
              }}>PRO</span>
            )}
          </div>
          <div className="micro text-fg-3 mt-0.5">
            {u.firstName} {u.lastName} · {u.bets} paris
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-sm font-bold" style={{ color: u.roi >= 0 ? 'var(--win-500)' : 'var(--loss-500)' }}>
            {formatPercent(u.roi)}
          </div>
          <div className="micro text-fg-3">ROI</div>
        </div>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onAction() }}
        className={action === 'add' ? 'btn-add' : ''}
        style={action === 'remove' ? {
          width: 32, height: 32, borderRadius: 8,
          background: 'var(--ink-700)', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        } : { flexShrink: 0, padding: '6px 10px', fontSize: 12 }}
      >
        {action === 'add' ? (
          <>
            <Icon name="add" size={12} color="white" />
            Ajouter
          </>
        ) : (
          <Icon name="close" size={14} color="muted" />
        )}
      </button>
    </div>
  )
}
