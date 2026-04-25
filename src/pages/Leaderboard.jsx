import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Icon from '../components/Icon.jsx'
import { useApp } from '../contexts/AppContext.jsx'
import { MOCK_USERS } from '../data/mockSocial.js'
import { formatPercent, formatCurrencyPrecise, computeROI, totalProfit, computeWinRate } from '../utils/stats.js'

export default function Leaderboard() {
  const navigate = useNavigate()
  const { user } = useApp()
  const [scope, setScope] = useState('global') // 'global' | 'friends'
  const [metric, setMetric] = useState('roi') // 'roi' | 'profit'

  // Stats du user actuel calculées depuis ses paris
  const myStats = useMemo(() => {
    const bets = user?.bets || []
    return {
      username: user?.username || 'toi',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      avatar: '👤',
      roi: computeROI(bets),
      profit: totalProfit(bets),
      winRate: computeWinRate(bets),
      bets: bets.length,
      plan: user?.plan || 'free',
      isMe: true,
    }
  }, [user])

  const list = useMemo(() => {
    let pool = scope === 'global'
      ? [...MOCK_USERS, myStats]
      : [
          myStats,
          ...((user?.friends || [])
            .map(f => MOCK_USERS.find(m => m.username === f))
            .filter(Boolean)),
        ]

    pool = pool.sort((a, b) => (b[metric] || 0) - (a[metric] || 0))
    return pool.map((u, i) => ({ ...u, rank: i + 1 }))
  }, [scope, metric, user, myStats])

  return (
    <>
      <TopBar title="Classement" />
      <div className="px-5 pt-2 pb-28">
        <div className="segmented mb-3">
          <button onClick={() => setScope('global')} className={`seg-btn ${scope === 'global' ? 'active' : ''}`}>
            Mondial
          </button>
          <button onClick={() => setScope('friends')} className={`seg-btn ${scope === 'friends' ? 'active' : ''}`}>
            Amis
          </button>
        </div>

        <div className="segmented mb-5" style={{ fontSize: 11 }}>
          <button onClick={() => setMetric('roi')} className={`seg-btn ${metric === 'roi' ? 'active' : ''}`}>
            ROI
          </button>
          <button onClick={() => setMetric('profit')} className={`seg-btn ${metric === 'profit' ? 'active' : ''}`}>
            Profit
          </button>
        </div>

        {list.length === 0 ? (
          <div className="card p-8 text-center">
            <Icon name="crown" size={40} color="muted" className="mx-auto mb-3" />
            <h3 className="h3 mb-1">Pas encore de classement</h3>
            <p className="body">Ajoute des amis pour les voir apparaître ici.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {list.map((u, i) => <LeaderRow key={u.username} u={u} metric={metric} onClick={() => !u.isMe && navigate(`/profile/${u.username}`)} />)}
          </div>
        )}
      </div>
    </>
  )
}

function LeaderRow({ u, metric, onClick }) {
  const value = metric === 'roi' ? formatPercent(u.roi) : formatCurrencyPrecise(u.profit)
  const valueColor = (u[metric] || 0) >= 0 ? 'var(--win-500)' : 'var(--loss-500)'
  const isPodium = u.rank <= 3

  const rankBadge = u.rank === 1 ? '🥇' : u.rank === 2 ? '🥈' : u.rank === 3 ? '🥉' : null

  return (
    <button
      onClick={onClick}
      disabled={u.isMe}
      className="card w-full p-3 flex items-center gap-3 text-left"
      style={{
        cursor: u.isMe ? 'default' : 'pointer',
        background: u.isMe ? 'rgba(41,98,255,0.12)' : undefined,
        borderColor: u.isMe ? 'var(--blue-500)' : undefined,
      }}
    >
      <div style={{
        width: 36, textAlign: 'center',
        fontSize: rankBadge ? 22 : 16,
        fontWeight: 700,
        color: u.isMe ? 'var(--blue-500)' : isPodium ? 'var(--gold-400)' : 'var(--fg-3)',
      }}>
        {rankBadge || `#${u.rank}`}
      </div>

      <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: 36, height: 36, background: 'var(--ink-700)', fontSize: 18 }}>
        {u.avatar}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="pill-label" style={{ fontSize: 13, color: u.isMe ? 'var(--blue-500)' : 'var(--fg-1)' }}>
            {u.isMe ? 'Toi' : `@${u.username}`}
          </span>
          {u.verified && <span style={{ color: 'var(--blue-500)', fontSize: 10 }}>✓</span>}
          {u.plan === 'premium' && (
            <span style={{
              fontSize: 8, fontWeight: 800, letterSpacing: '0.1em',
              color: '#1a0f00', background: 'linear-gradient(135deg, #ffe587, #f0c85a)',
              padding: '1px 5px', borderRadius: 3,
            }}>PRO</span>
          )}
        </div>
        <div className="micro text-fg-3 mt-0.5">
          {u.bets} paris · {u.winRate?.toFixed?.(0) || u.winRate}% gagnés
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <div className="text-sm font-bold" style={{ color: valueColor }}>{value}</div>
        <div className="micro text-fg-3">{metric === 'roi' ? 'ROI' : 'Profit'}</div>
      </div>
    </button>
  )
}
