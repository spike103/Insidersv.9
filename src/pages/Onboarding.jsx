import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext.jsx'
import Icon from '../components/Icon.jsx'

const SLIDES = [
  {
    verb: 'AJOUTE',
    rest: 'tes paris en quelques secondes',
    body: "Tennis principalement, et même tes combinés foot ou basket. On gère tous tes types de paris : ML, sets, totaux, handicaps.",
    illus: 'add',
  },
  {
    verb: 'DÉCOUVRE',
    rest: 'tes patterns cachés',
    body: "Surface qui te réussit, types de paris à éviter, rythme et stake variance. On te révèle ce que tu n'avais jamais remarqué.",
    illus: 'insights',
  },
  {
    verb: 'RIVALISE',
    rest: 'avec tes amis',
    body: "Ajoute tes potes, regarde leurs stats, compare vos ROI. Et si t'es bon, monte dans le classement mondial.",
    illus: 'social',
  },
  {
    verb: 'PARTAGE',
    rest: 'tes meilleurs récaps',
    body: "Génère des cartes Insiders à partager sur les réseaux. Tes stats deviennent ta marque.",
    illus: 'share',
  },
]

export default function Onboarding() {
  const { setOnboardingDone, user } = useApp()
  const [slide, setSlide] = useState(0)
  const next = () => {
    if (slide < SLIDES.length - 1) setSlide(slide + 1)
    else setOnboardingDone()
  }
  const skip = () => setOnboardingDone()
  const current = SLIDES[slide]

  return (
    <div className="min-h-screen court-bg flex flex-col safe-top safe-bottom">
      <div className="flex items-center justify-between px-5 pt-4 h-14">
        <button
          onClick={() => slide > 0 && setSlide(slide - 1)}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--ink-800)', opacity: slide > 0 ? 1 : 0, pointerEvents: slide > 0 ? 'auto' : 'none', border: 'none', cursor: 'pointer' }}
        >
          <Icon name="chevron_left" size={18} />
        </button>
        <span className="micro text-fg-1" style={{ fontWeight: 700 }}>{slide + 1}/{SLIDES.length}</span>
        <button
          onClick={skip}
          className="micro"
          style={{ color: 'var(--fg-3)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {slide === SLIDES.length - 1 ? '' : 'Passer'}
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6">
        {/* Greeting personnalisé */}
        {slide === 0 && user?.firstName && (
          <div className="caption mb-4" style={{ color: 'var(--blue-500)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Bienvenue {user.firstName} 👋
          </div>
        )}

        <h1 className="display" style={{ fontSize: 30, lineHeight: 1.1, marginBottom: 14 }}>
          <span className="accent-word">{current.verb}</span>{' '}
          <span style={{ color: 'white', fontStyle: 'italic' }}>{current.rest}</span>
        </h1>
        <p className="body" style={{ color: 'var(--fg-2)', marginBottom: 28 }}>
          {current.body}
        </p>

        {/* Illustration custom */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 200,
        }}>
          {current.illus === 'add' && <IllusAdd />}
          {current.illus === 'insights' && <IllusInsights />}
          {current.illus === 'social' && <IllusSocial />}
          {current.illus === 'share' && <IllusShare />}
        </div>
      </div>

      <div className="px-6 pb-8 pt-4 space-y-3">
        <div className="flex items-center justify-center gap-2 mb-2">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all"
              style={{
                width: i === slide ? 28 : 8, height: 6,
                background: i === slide ? 'var(--blue-500)' : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
        <button onClick={next} className="btn-primary">
          {slide === SLIDES.length - 1 ? "C'est parti" : 'Continuer'}
        </button>
      </div>
    </div>
  )
}

// ============ ILLUSTRATIONS INLINE ============

function IllusAdd() {
  return (
    <svg viewBox="0 0 320 240" width="100%" style={{ maxWidth: 320 }}>
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2962ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2962ff" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* card 1 - tennis */}
      <g transform="translate(20, 35)">
        <rect width="200" height="62" rx="14" fill="var(--ink-800)" stroke="var(--ink-600)" />
        <rect x="12" y="10" width="38" height="14" rx="7" fill="rgba(34,197,94,0.18)" stroke="rgba(34,197,94,0.4)" />
        <text x="31" y="20" textAnchor="middle" fontSize="7" fontWeight="800" fill="#22c55e" letterSpacing="0.5">WON</text>
        <text x="12" y="40" fontSize="13" fontWeight="700" fill="white" fontFamily="Poppins">Alcaraz vs. Sinner</text>
        <text x="12" y="52" fontSize="9" fill="var(--fg-3)" fontFamily="Poppins">Roland-Garros · F</text>
        <text x="188" y="40" textAnchor="end" fontSize="13" fontWeight="700" fill="#22c55e" fontFamily="Poppins">+42€</text>
      </g>
      {/* card 2 - foot */}
      <g transform="translate(85, 110)">
        <rect width="200" height="62" rx="14" fill="var(--ink-800)" stroke="var(--ink-600)" />
        <rect x="12" y="10" width="46" height="14" rx="7" fill="rgba(41,98,255,0.18)" stroke="rgba(41,98,255,0.4)" />
        <text x="35" y="20" textAnchor="middle" fontSize="7" fontWeight="800" fill="#2962ff" letterSpacing="0.5">COMBO</text>
        <text x="12" y="40" fontSize="13" fontWeight="700" fill="white" fontFamily="Poppins">PSG · Real · Lakers</text>
        <text x="12" y="52" fontSize="9" fill="var(--fg-3)" fontFamily="Poppins">3 matchs · @ 8.45</text>
        <text x="188" y="40" textAnchor="end" fontSize="13" fontWeight="700" fill="#2962ff" fontFamily="Poppins">10€ → 84€</text>
      </g>
      {/* + bubble */}
      <g transform="translate(265, 165)">
        <circle r="22" fill="#2962ff" />
        <circle r="22" fill="#2962ff" opacity="0.35" transform="scale(1.4)" />
        <path d="M -8 0 L 8 0 M 0 -8 L 0 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function IllusInsights() {
  return (
    <svg viewBox="0 0 320 240" width="100%" style={{ maxWidth: 320 }}>
      <defs>
        <linearGradient id="gi" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* big chart card */}
      <g transform="translate(20, 30)">
        <rect width="280" height="130" rx="16" fill="var(--ink-800)" stroke="var(--ink-600)" />
        <text x="16" y="22" fontSize="9" fontWeight="700" fill="var(--fg-3)" letterSpacing="1.5" fontFamily="Poppins">BANKROLL</text>
        <text x="16" y="42" fontSize="22" fontWeight="700" fill="white" fontFamily="Poppins">1 254€</text>
        <text x="80" y="42" fontSize="11" fontWeight="700" fill="#22c55e" fontFamily="Poppins">+25.4%</text>
        {/* curve */}
        <path d="M 16 110 L 56 100 L 96 105 L 136 85 L 176 95 L 216 70 L 256 75" stroke="#22c55e" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 16 110 L 56 100 L 96 105 L 136 85 L 176 95 L 216 70 L 256 75 L 256 124 L 16 124 Z" fill="url(#gi)" />
        <circle cx="216" cy="70" r="4" fill="#22c55e" stroke="var(--ink-900)" strokeWidth="1.5" />
        <circle cx="96" cy="105" r="3" fill="#ef4444" />
      </g>
      {/* insight pill below */}
      <g transform="translate(40, 175)">
        <rect width="240" height="42" rx="10" fill="rgba(240,224,128,0.1)" stroke="rgba(240,224,128,0.4)" />
        <circle cx="20" cy="21" r="7" fill="#f0e080" />
        <text x="35" y="18" fontSize="8" fontWeight="700" fill="#f0e080" letterSpacing="1.5" fontFamily="Poppins">INSIGHT</text>
        <text x="35" y="32" fontSize="10" fontWeight="600" fill="white" fontFamily="Poppins">3× meilleur sur terre que sur dur</text>
      </g>
    </svg>
  )
}

function IllusSocial() {
  return (
    <svg viewBox="0 0 320 240" width="100%" style={{ maxWidth: 320 }}>
      {/* leaderboard rows */}
      {[
        { y: 30, rank: 1, name: 'spike', roi: '+34.2%', flag: '🥇' },
        { y: 80, rank: 2, name: 'tennistar', roi: '+28.5%', flag: '🥈' },
        { y: 130, rank: 3, name: 'alcaraz_fan', roi: '+24.8%', flag: '🥉' },
        { y: 180, rank: 7, name: 'toi', roi: '+12.1%', flag: '' },
      ].map((row, i) => (
        <g key={i} transform={`translate(20, ${row.y})`}>
          <rect width="280" height="40" rx="10"
            fill={row.name === 'toi' ? 'rgba(41,98,255,0.12)' : 'var(--ink-800)'}
            stroke={row.name === 'toi' ? 'var(--blue-500)' : 'var(--ink-600)'} />
          <text x="14" y="25" fontSize="14" fontWeight="700" fill={row.name === 'toi' ? 'var(--blue-500)' : 'var(--fg-3)'} fontFamily="Poppins">
            #{row.rank}
          </text>
          <text x="40" y="20" fontSize="11" fontWeight="700" fill="white" fontFamily="Poppins">@{row.name}</text>
          <text x="40" y="32" fontSize="8" fill="var(--fg-3)" fontFamily="Poppins">{row.flag ? row.flag + ' Top' : 'Toi'}</text>
          <text x="266" y="25" textAnchor="end" fontSize="13" fontWeight="700" fill="#22c55e" fontFamily="Poppins">{row.roi}</text>
        </g>
      ))}
    </svg>
  )
}

function IllusShare() {
  return (
    <svg viewBox="0 0 320 240" width="100%" style={{ maxWidth: 320 }}>
      <defs>
        <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffe587" />
          <stop offset="60%" stopColor="#f0c85a" />
          <stop offset="100%" stopColor="#d4a33a" />
        </linearGradient>
      </defs>
      <g transform="translate(60, 25)">
        <rect width="200" height="190" rx="20" fill="url(#gold)" />
        <text x="16" y="22" fontSize="8" fontWeight="800" fill="#3d2a00" letterSpacing="2" fontFamily="Poppins">INSIDERS</text>
        <text x="184" y="22" textAnchor="end" fontSize="7" fontWeight="700" fill="#3d2a00" letterSpacing="1.2" fontFamily="Poppins">AVR 2025</text>

        <text x="16" y="55" fontSize="14" fontWeight="700" fill="#1a0f00" fontStyle="italic" fontFamily="Poppins">SPIKE, THAT'S</text>
        <text x="16" y="71" fontSize="14" fontWeight="700" fill="#1a0f00" fontStyle="italic" fontFamily="Poppins">YOUR READ.</text>

        <rect x="16" y="84" width="168" height="36" rx="8" fill="rgba(26,15,0,0.12)" />
        <text x="24" y="98" fontSize="7" fontWeight="700" fill="#3d2a00" letterSpacing="1.2" fontFamily="Poppins">ROI</text>
        <text x="24" y="116" fontSize="20" fontWeight="700" fill="#1a0f00" fontStyle="italic" fontFamily="Poppins">+25.4%</text>

        <rect x="16" y="126" width="80" height="32" rx="6" fill="rgba(26,15,0,0.12)" />
        <text x="22" y="138" fontSize="6" fontWeight="700" fill="#3d2a00" letterSpacing="1" fontFamily="Poppins">PROFIT</text>
        <text x="22" y="153" fontSize="14" fontWeight="700" fill="#1a0f00" fontFamily="Poppins">+254€</text>

        <rect x="104" y="126" width="80" height="32" rx="6" fill="rgba(26,15,0,0.12)" />
        <text x="110" y="138" fontSize="6" fontWeight="700" fill="#3d2a00" letterSpacing="1" fontFamily="Poppins">WIN RATE</text>
        <text x="110" y="153" fontSize="14" fontWeight="700" fill="#1a0f00" fontFamily="Poppins">68%</text>

        <text x="100" y="178" textAnchor="middle" fontSize="6" fontStyle="italic" fontWeight="600" fill="#3d2a00" fontFamily="Poppins">Every bet hides a truth.</text>
      </g>
    </svg>
  )
}
