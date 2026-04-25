import React, { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Icon from '../components/Icon.jsx'
import { useApp } from '../contexts/AppContext.jsx'
import { MOCK_USERS, mockPendingBets } from '../data/mockSocial.js'
import { formatPercent, formatCurrencyPrecise } from '../utils/stats.js'

export default function ProfileView() {
  const { username } = useParams()
  const navigate = useNavigate()
  const { user, addFriend, removeFriend } = useApp()
  const target = useMemo(() => MOCK_USERS.find(u => u.username === username), [username])
  const isFriend = (user?.friends || []).includes(username)
  const pending = useMemo(() => target ? mockPendingBets(target.username) : [], [target])

  if (!target) {
    return (
      <>
        <TopBar showBack />
        <div className="px-5 pt-4 pb-24 text-center">
          <div className="card p-6">
            <p className="body">Profil introuvable.</p>
          </div>
        </div>
      </>
    )
  }

  // Niveau de visibilité simulé
  // 'friends' → seulement si on est ami, sinon flouté
  // 'public' → toujours visible
  // 'private' → masqué partout
  const privacy = target.privacy || { showStats: 'public', showPendingBets: 'friends' }
  const canSeeStats = privacy.showStats === 'public' || (privacy.showStats === 'friends' && isFriend)
  const canSeePending = privacy.showPendingBets === 'public' || (privacy.showPendingBets === 'friends' && isFriend)

  return (
    <>
      <TopBar showBack />
      <div className="px-5 pt-2 pb-28">
        {/* Hero profil */}
        <div className="card p-5 mb-4 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{ width: 64, height: 64, background: 'var(--ink-700)', fontSize: 32 }}>
              {target.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="pill-label text-blue" style={{ fontSize: 16 }}>@{target.username}</span>
                {target.verified && <span style={{ color: 'var(--blue-500)', fontSize: 12, fontWeight: 800 }}>✓</span>}
                {target.plan === 'premium' && (
                  <span style={{
                    fontSize: 9, fontWeight: 800, letterSpacing: '0.1em',
                    color: '#1a0f00', background: 'linear-gradient(135deg, #ffe587, #f0c85a)',
                    padding: '2px 6px', borderRadius: 4,
                  }}>PRO</span>
                )}
              </div>
              <div className="caption mt-1">
                {target.firstName} {target.lastName} · {target.country}
              </div>
            </div>
          </div>

          {isFriend ? (
            <button
              onClick={() => removeFriend(target.username)}
              className="btn-ghost w-full"
              style={{ color: 'var(--loss-400)', borderColor: 'rgba(239,68,68,0.3)', fontSize: 13 }}
            >
              <Icon name="close" size={14} />
              Retirer des amis
            </button>
          ) : (
            <button onClick={() => addFriend(target.username)} className="btn-primary">
              <Icon name="add" size={14} color="white" />
              Ajouter en ami
            </button>
          )}
        </div>

        {/* Stats — flouté si privacy='friends' et pas ami */}
        {canSeeStats ? (
          <>
            <h3 className="h3 mb-3">Stats</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <StatCard label="ROI" value={formatPercent(target.roi)} positive={target.roi >= 0} />
              <StatCard label="Profit" value={formatCurrencyPrecise(target.profit)} positive={target.profit >= 0} />
              <StatCard label="Paris" value={target.bets.toString()} neutral />
              <StatCard label="% réussis" value={`${target.winRate}%`} positive={target.winRate >= 50} />
            </div>
          </>
        ) : (
          <BlurredCard message="Stats visibles aux amis uniquement" cta="Ajouter en ami" onAction={() => addFriend(target.username)} />
        )}

        {/* Paris en cours */}
        <h3 className="h3 mb-3 mt-6">Paris en cours</h3>
        {canSeePending ? (
          pending.length === 0 ? (
            <div className="card p-5 text-center caption">Aucun pari en cours.</div>
          ) : (
            <div className="space-y-2">
              {pending.map((p, i) => (
                <div key={i} className="card p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span style={{
                      padding: '3px 8px', borderRadius: 6,
                      background: 'rgba(41,98,255,0.15)',
                      border: '1px solid rgba(41,98,255,0.35)',
                      fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
                      color: 'var(--blue-500)',
                    }}>
                      EN COURS
                    </span>
                    <span style={{ fontSize: 18 }}>
                      {p.sport === 'tennis' ? '🎾' : p.sport === 'football' ? '⚽' : '🏀'}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.match}</div>
                  <div className="micro text-fg-3 mt-1">{p.league}</div>
                  <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid var(--ink-600)' }}>
                    <span className="caption">Mise <b style={{ color: 'var(--fg-1)' }}>{p.stake}€</b></span>
                    <span className="font-bold" style={{ color: 'var(--blue-500)', fontSize: 14 }}>@ {p.odd.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <BlurredCard message="Paris en cours visibles aux amis uniquement" cta="Ajouter en ami" onAction={() => addFriend(target.username)} />
        )}
      </div>
    </>
  )
}

function StatCard({ label, value, positive, neutral }) {
  const color = neutral ? 'var(--fg-1)' : positive ? 'var(--win-500)' : 'var(--loss-500)'
  return (
    <div className="card p-3">
      <div className="field-label" style={{ marginBottom: 6 }}>{label}</div>
      <div className="stat-value" style={{ color, fontSize: 22 }}>{value}</div>
    </div>
  )
}

function BlurredCard({ message, cta, onAction }) {
  return (
    <div className="card p-6 text-center" style={{
      backgroundImage: 'repeating-linear-gradient(45deg, transparent 0 6px, rgba(255,255,255,0.03) 6px 12px)',
    }}>
      <Icon name="incognito" size={28} color="muted" className="mx-auto mb-3" />
      <p className="body mb-3">{message}</p>
      {cta && (
        <button onClick={onAction} className="btn-primary" style={{ width: 'auto', padding: '10px 18px' }}>
          {cta}
        </button>
      )}
    </div>
  )
}
