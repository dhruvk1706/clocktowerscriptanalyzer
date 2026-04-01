// Icon helpers per character type
export const TEAM_CONFIG = {
  townsfolk: {
    label: 'Townsfolk',
    icon: '🏘️',
    countClass: 'count-townsfolk',
    tabActive: 'active-townsfolk',
    badgeClass: 'badge-townsfolk',
    color: '#3b82f6',
  },
  outsider: {
    label: 'Outsiders',
    icon: '🌙',
    countClass: 'count-outsider',
    tabActive: 'active-outsider',
    badgeClass: 'badge-outsider',
    color: '#10b981',
  },
  minion: {
    label: 'Minions',
    icon: '👿',
    countClass: 'count-minion',
    tabActive: 'active-minion',
    badgeClass: 'badge-minion',
    color: '#ef4444',
  },
  demon: {
    label: 'Demons',
    icon: '😈',
    countClass: 'count-demon',
    tabActive: 'active-demon',
    badgeClass: 'badge-demon',
    color: '#dc2626',
  },
}

export const TEAMS_ORDER = ['townsfolk', 'outsider', 'minion', 'demon']

export function getTeamConfig(team) {
  return TEAM_CONFIG[team] ?? TEAM_CONFIG.townsfolk
}

// BotC token image URL from the townsquare CDN
export function getTokenUrl(id) {
  return `https://raw.githubusercontent.com/bra1n/townsquare/main/src/assets/icons/${id}.png`
}
