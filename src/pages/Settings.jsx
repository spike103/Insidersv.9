import React, { useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Icon from '../components/Icon.jsx'
import { useApp } from '../contexts/AppContext.jsx'

export default function Settings() {
  const {
    user, logout, resetCurrentUser, deleteCurrentUser,
    updateStrategy, updateGoals, setBankroll, setCurrency, seedDemoData,
    removeCustomPlayer, removeCustomBetType,
    updatePrivacy, upgradeToPremium, downgradeToFree,
  } = useApp()
  const [bankroll, setBankrollValue] = useState(String(user?.bankrollStart || 500))
  const [confirmReset, setConfirmReset] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (!user) return null

  return (
    <>
      <TopBar title="Réglages" showBack />
      <div className="px-5 pt-2 pb-28 space-y-6">
        <section>
          <h2 className="field-label">Profil</h2>
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2962ff, #5b83ff)', fontWeight: 700, fontSize: 16, color: 'white' }}>
                {(user.firstName || user.username || '?').slice(0, 1).toUpperCase()}
                {(user.lastName || '').slice(0, 1).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="h3 truncate">
                  {user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user.pseudo}
                </div>
                <div className="caption">@{user.username || user.pseudo} · Membre depuis le {new Date(user.createdAt).toLocaleDateString('fr-FR')}</div>
                {user.email && <div className="micro text-fg-3 mt-1">{user.email}</div>}
              </div>
              <button onClick={logout} className="btn-ghost" style={{ padding: '8px 12px', fontSize: 12 }}>
                <Icon name="logout" size={13} />
                Déconnexion
              </button>
            </div>
          </div>
        </section>

        {/* PREMIUM */}
        <section>
          <h2 className="field-label">Plan</h2>
          {user.plan === 'premium' ? (
            <div className="card-gold" style={{ padding: 16, color: '#1a0f00' }}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="micro" style={{ color: '#3d2a00', fontWeight: 700, letterSpacing: '0.15em' }}>PLAN ACTUEL</div>
                  <div style={{ fontSize: 22, fontWeight: 700, fontStyle: 'italic' }}>PREMIUM</div>
                </div>
                <Icon name="crown" size={32} color="white" style={{ filter: 'none' }} />
              </div>
              <p className="body" style={{ color: '#1a0f00', fontSize: 13 }}>
                Paris illimités, toutes les analyses débloquées, sans publicité.
              </p>
              <button
                onClick={() => { if (confirm('Repasser en Free ?')) downgradeToFree() }}
                className="btn-ghost mt-3"
                style={{ width: '100%', background: 'rgba(26,15,0,0.08)', borderColor: 'rgba(26,15,0,0.25)', color: '#1a0f00', fontSize: 12 }}
              >
                Revenir en Free
              </button>
            </div>
          ) : (
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="micro" style={{ color: 'var(--fg-3)', fontWeight: 700, letterSpacing: '0.1em' }}>PLAN ACTUEL</div>
                  <div className="h3 mt-1">Free</div>
                  <div className="caption mt-1">10 paris/mois · 1 joueur custom · 1 insight visible</div>
                </div>
              </div>
              <div style={{
                padding: 14, borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(240,200,90,0.15), rgba(240,200,90,0.04))',
                border: '1px solid rgba(240,200,90,0.4)',
                marginBottom: 10,
              }}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="crown" size={16} color="gold" />
                  <span className="pill-label" style={{ color: 'var(--gold-400)', fontSize: 14 }}>PASSE EN PREMIUM</span>
                </div>
                <ul style={{ fontSize: 12, color: 'var(--fg-2)', paddingLeft: 16, margin: 0 }}>
                  <li>Paris illimités</li>
                  <li>Tous les insights & analyses débloqués</li>
                  <li>Pas de publicité</li>
                  <li>Export PDF des récaps</li>
                </ul>
              </div>
              <button onClick={upgradeToPremium} className="btn-primary" style={{ background: 'linear-gradient(135deg, #ffe587, #f0c85a)', color: '#1a0f00', boxShadow: '0 0 20px rgba(240,200,90,0.4)' }}>
                Passer en Premium
              </button>
              <div className="caption mt-2 text-center" style={{ fontSize: 10 }}>
                Bouton de démo — facturation Stripe à venir
              </div>
            </div>
          )}
        </section>

        {/* CONFIDENTIALITÉ */}
        <section>
          <h2 className="field-label">Confidentialité</h2>
          <div className="card p-4 space-y-4">
            <PrivacyRow
              label="Mes stats"
              hint="Qui peut voir ton ROI, profit, win rate"
              value={user.privacy?.showStats || 'friends'}
              onChange={(v) => updatePrivacy({ showStats: v })}
            />
            <PrivacyRow
              label="Mes paris en cours"
              hint="Qui peut voir tes paris pending"
              value={user.privacy?.showPendingBets || 'friends'}
              onChange={(v) => updatePrivacy({ showPendingBets: v })}
            />
            <div className="flex items-start justify-between gap-3 pt-3" style={{ borderTop: '1px solid var(--ink-600)' }}>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 14, fontWeight: 600 }}>Apparaître au classement</div>
                <div className="caption mt-1">Ton @username sera visible dans le leaderboard mondial</div>
              </div>
              <button
                onClick={() => updatePrivacy({ showInLeaderboard: !user.privacy?.showInLeaderboard })}
                style={{
                  width: 48, height: 28, borderRadius: 14,
                  background: user.privacy?.showInLeaderboard !== false ? 'var(--blue-500)' : 'var(--ink-700)',
                  border: 'none', cursor: 'pointer', position: 'relative',
                  transition: 'background 200ms', flexShrink: 0,
                }}
              >
                <div style={{
                  position: 'absolute', top: 2,
                  left: user.privacy?.showInLeaderboard !== false ? 22 : 2,
                  width: 24, height: 24, borderRadius: '50%',
                  background: 'white', transition: 'left 200ms',
                }} />
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 className="field-label">Bankroll</h2>
          <div className="card p-4 space-y-3">
            <div>
              <label className="micro text-fg-3 block mb-2">Capital de départ ({user.currency})</label>
              <div className="flex gap-2">
                <input type="number" inputMode="decimal" value={bankroll} onChange={(e) => setBankrollValue(e.target.value)} />
                <button onClick={() => setBankroll(Number(bankroll) || 0)} className="btn-primary" style={{ width: 'auto', padding: '12px 16px' }}>
                  <Icon name="check" size={16} />
                </button>
              </div>
            </div>
            <div>
              <label className="micro text-fg-3 block mb-2">Devise</label>
              <select value={user.currency} onChange={(e) => setCurrency(e.target.value)}>
                <option value="€">Euro (€)</option>
                <option value="$">Dollar ($)</option>
                <option value="£">Livre (£)</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h2 className="field-label">Stratégie de mise</h2>
          <div className="card p-4 space-y-3">
            <div>
              <label className="micro text-fg-3 block mb-2">Type de mise</label>
              <select value={user.strategy.type} onChange={(e) => updateStrategy({ type: e.target.value })}>
                <option value="flat">Mise fixe</option>
                <option value="percent">% de bankroll</option>
                <option value="kelly">Critère de Kelly</option>
              </select>
            </div>
            {user.strategy.type === 'flat' && (
              <div>
                <label className="micro text-fg-3 block mb-2">Mise ({user.currency})</label>
                <input type="number" value={user.strategy.flatAmount} onChange={(e) => updateStrategy({ flatAmount: Number(e.target.value) || 0 })} />
              </div>
            )}
            {user.strategy.type === 'percent' && (
              <div>
                <label className="micro text-fg-3 block mb-2">% de bankroll</label>
                <input type="number" step="0.1" value={user.strategy.percentAmount} onChange={(e) => updateStrategy({ percentAmount: Number(e.target.value) || 0 })} />
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="micro text-fg-3 block mb-2">Cote min</label>
                <input type="number" step="0.1" value={user.strategy.minOdd} onChange={(e) => updateStrategy({ minOdd: Number(e.target.value) || 0 })} />
              </div>
              <div>
                <label className="micro text-fg-3 block mb-2">Cote max</label>
                <input type="number" step="0.1" value={user.strategy.maxOdd} onChange={(e) => updateStrategy({ maxOdd: Number(e.target.value) || 0 })} />
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="field-label">Objectifs</h2>
          <div className="card p-4 grid grid-cols-2 gap-3">
            <div>
              <label className="micro text-fg-3 block mb-2">Profit mensuel ({user.currency})</label>
              <input type="number" value={user.goals.monthlyProfit} onChange={(e) => updateGoals({ monthlyProfit: Number(e.target.value) || 0 })} />
            </div>
            <div>
              <label className="micro text-fg-3 block mb-2">ROI mensuel (%)</label>
              <input type="number" step="0.5" value={user.goals.monthlyROI} onChange={(e) => updateGoals({ monthlyROI: Number(e.target.value) || 0 })} />
            </div>
          </div>
        </section>

        {user.customPlayers?.length > 0 && (
          <section>
            <h2 className="field-label">Joueurs personnalisés ({user.customPlayers.length})</h2>
            <div className="card p-2 space-y-1">
              {user.customPlayers.map(p => (
                <div key={p.id} className="flex items-center justify-between px-2 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span>{p.flag}</span>
                    <span className="text-sm truncate">{p.name}</span>
                    <span className="micro text-fg-3">{p.tour}</span>
                  </div>
                  <button onClick={() => removeCustomPlayer(p.id)} className="w-8 h-8 flex items-center justify-center" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                    <Icon name="clear" size={16} color="muted" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="field-label">Données</h2>
          <div className="space-y-2">
            <button onClick={seedDemoData} className="btn-ghost w-full">
              <Icon name="sparkle" size={15} /> Charger données de démo
            </button>
            {!confirmReset ? (
              <button onClick={() => setConfirmReset(true)} className="btn-ghost w-full" style={{ color: 'var(--gold-400)', borderColor: 'rgba(240,224,128,0.3)' }}>
                <Icon name="refresh" size={15} /> Réinitialiser mes données
              </button>
            ) : (
              <div className="card p-3 space-y-2" style={{ borderColor: 'rgba(240,224,128,0.4)' }}>
                <p className="caption">Toutes tes données seront effacées.</p>
                <div className="flex gap-2">
                  <button onClick={() => { resetCurrentUser(); setConfirmReset(false) }} className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: 13 }}>Confirmer</button>
                  <button onClick={() => setConfirmReset(false)} className="btn-ghost" style={{ flex: 1, padding: '10px', fontSize: 13 }}>Annuler</button>
                </div>
              </div>
            )}
            {!confirmDelete ? (
              <button onClick={() => setConfirmDelete(true)} className="btn-ghost w-full" style={{ color: 'var(--loss-400)', borderColor: 'rgba(239,68,68,0.3)' }}>
                <Icon name="trash" size={15} /> Supprimer mon compte
              </button>
            ) : (
              <div className="card p-3 space-y-2" style={{ borderColor: 'rgba(239,68,68,0.4)' }}>
                <p className="caption">Action irréversible.</p>
                <div className="flex gap-2">
                  <button onClick={deleteCurrentUser} className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: 13, background: 'var(--loss-500)', boxShadow: 'none' }}>Supprimer</button>
                  <button onClick={() => setConfirmDelete(false)} className="btn-ghost" style={{ flex: 1, padding: '10px', fontSize: 13 }}>Annuler</button>
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="text-center micro text-fg-4">Insiders v2 · MVP local</div>
      </div>
    </>
  )
}

function PrivacyRow({ label, hint, value, onChange }) {
  const options = [
    { id: 'public', label: 'Tous', icon: '🌍' },
    { id: 'friends', label: 'Amis', icon: '👥' },
    { id: 'private', label: 'Privé', icon: '🔒' },
  ]
  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{label}</div>
      <div className="caption" style={{ marginBottom: 8 }}>{hint}</div>
      <div className="grid grid-cols-3 gap-2">
        {options.map(o => (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            style={{
              padding: '8px 4px', borderRadius: 8,
              background: value === o.id ? 'rgba(41,98,255,0.12)' : 'var(--ink-700)',
              border: value === o.id ? '1.5px solid var(--blue-500)' : '1px solid var(--ink-600)',
              color: value === o.id ? 'var(--blue-500)' : 'var(--fg-2)',
              fontSize: 11, fontWeight: 700, cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}
          >
            <span style={{ fontSize: 14 }}>{o.icon}</span>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
