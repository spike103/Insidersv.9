// Données factices pour les pages sociales (en attendant Supabase)
// Quand on passera au backend, ce fichier sera supprimé et remplacé par des fetchs.

export const MOCK_USERS = [
  { username: 'spike', firstName: 'Spike', lastName: 'D.', avatar: '🎾', roi: 34.2, profit: 1456, bets: 87, winRate: 71, plan: 'premium', verified: true, country: 'FRA' },
  { username: 'tennistar', firstName: 'Mathieu', lastName: 'L.', avatar: '🏆', roi: 28.5, profit: 1124, bets: 142, winRate: 68, plan: 'premium', verified: true, country: 'FRA' },
  { username: 'alcaraz_fan', firstName: 'Jorge', lastName: 'M.', avatar: '⭐', roi: 24.8, profit: 989, bets: 102, winRate: 64, plan: 'free', country: 'ESP' },
  { username: 'sinner4ever', firstName: 'Marco', lastName: 'B.', avatar: '🇮🇹', roi: 22.1, profit: 876, bets: 98, winRate: 62, plan: 'premium', country: 'ITA' },
  { username: 'claygod', firstName: 'Pedro', lastName: 'R.', avatar: '🟠', roi: 19.7, profit: 743, bets: 156, winRate: 58, plan: 'free', country: 'ESP' },
  { username: 'grass_master', firstName: 'James', lastName: 'W.', avatar: '🌱', roi: 18.3, profit: 612, bets: 67, winRate: 65, plan: 'free', country: 'GBR' },
  { username: 'roland_bro', firstName: 'Antoine', lastName: 'P.', avatar: '🥖', roi: 16.5, profit: 558, bets: 89, winRate: 55, plan: 'free', country: 'FRA' },
  { username: 'serve_volley', firstName: 'Tom', lastName: 'H.', avatar: '🎯', roi: 14.8, profit: 489, bets: 73, winRate: 60, plan: 'free', country: 'AUS' },
  { username: 'underdog_king', firstName: 'Carlos', lastName: 'V.', avatar: '🐺', roi: 13.2, profit: 432, bets: 121, winRate: 48, plan: 'free', country: 'ARG' },
  { username: 'set_breaker', firstName: 'Lucas', lastName: 'D.', avatar: '⚡', roi: 11.6, profit: 376, bets: 95, winRate: 53, plan: 'free', country: 'FRA' },
  { username: 'ace_machine', firstName: 'Niels', lastName: 'K.', avatar: '🔥', roi: 10.4, profit: 312, bets: 84, winRate: 56, plan: 'free', country: 'NED' },
  { username: 'parisien95', firstName: 'Yann', lastName: 'B.', avatar: '🗼', roi: 9.1, profit: 287, bets: 110, winRate: 51, plan: 'free', country: 'FRA' },
  { username: 'baseliner', firstName: 'Andrea', lastName: 'F.', avatar: '🎾', roi: 7.5, profit: 234, bets: 88, winRate: 49, plan: 'free', country: 'ITA' },
  { username: 'us_open_fan', firstName: 'Sarah', lastName: 'M.', avatar: '🗽', roi: 6.2, profit: 198, bets: 67, winRate: 52, plan: 'free', country: 'USA' },
  { username: 'fed_disciple', firstName: 'Roger', lastName: 'L.', avatar: '👑', roi: 4.8, profit: 145, bets: 78, winRate: 47, plan: 'free', country: 'SUI' },
  { username: 'rookie_22', firstName: 'Léo', lastName: 'T.', avatar: '🌟', roi: 3.1, profit: 87, bets: 34, winRate: 50, plan: 'free', country: 'FRA' },
  { username: 'wta_only', firstName: 'Emma', lastName: 'B.', avatar: '🎀', roi: 2.4, profit: 65, bets: 56, winRate: 48, plan: 'free', country: 'FRA' },
  { username: 'minus_man', firstName: 'Jordan', lastName: 'V.', avatar: '📉', roi: -2.1, profit: -54, bets: 89, winRate: 41, plan: 'free', country: 'BEL' },
  { username: 'tilt_master', firstName: 'Pierre', lastName: 'R.', avatar: '😅', roi: -5.7, profit: -132, bets: 145, winRate: 38, plan: 'free', country: 'FRA' },
  { username: 'newbie', firstName: 'Sam', lastName: 'A.', avatar: '🌱', roi: -8.3, profit: -167, bets: 42, winRate: 36, plan: 'free', country: 'CAN' },
]

// Mock paris en cours pour un user donné
export function mockPendingBets(username) {
  // Génère 2-3 paris pending pour la démo
  const samples = [
    { match: 'Alcaraz vs. Sinner', league: 'Roland-Garros · F', stake: 50, odd: 1.85, sport: 'tennis' },
    { match: 'Djokovic vs. Zverev', league: 'Madrid · SF', stake: 30, odd: 2.10, sport: 'tennis' },
    { match: 'PSG vs. Real Madrid', league: 'Champions League · SF', stake: 25, odd: 2.45, sport: 'football' },
    { match: 'Lakers vs. Warriors', league: 'NBA · Regular', stake: 20, odd: 1.92, sport: 'basket' },
  ]
  // Hash simple sur username pour avoir des paris stables
  const seed = username.charCodeAt(0) + username.length
  const count = (seed % 3) + 1
  return samples.slice(0, count)
}
