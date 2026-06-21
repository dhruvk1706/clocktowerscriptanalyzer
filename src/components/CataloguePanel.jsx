'use client'
import { useState, useMemo, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import CharacterCard from './CharacterCard'
import { TEAM_CONFIG, TEAMS_ORDER, getTeamConfig } from '../utils/constants'
import { fetchRoles } from '../store/rolesSlice'

const ALL_TABS = [
  { key: 'all', label: 'All', icon: '✦', activeClass: 'active-all' },
  ...TEAMS_ORDER.map((key) => ({
    key,
    label: TEAM_CONFIG[key].label,
    icon: TEAM_CONFIG[key].icon,
    activeClass: TEAM_CONFIG[key].tabActive,
  })),
]

export default function CataloguePanel() {
  const dispatch = useDispatch()
  const { roles, loading, error } = useSelector((s) => s.roles)
  const script = useSelector((s) => s.script)

  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => { dispatch(fetchRoles()) }, [dispatch])

  const counts = useMemo(() => {
    const c = {}
    TEAMS_ORDER.forEach((t) => { c[t] = roles.filter((r) => r.team === t).length })
    return c
  }, [roles])

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return roles.filter((r) => {
      const matchTeam = activeTab === 'all' || r.team === activeTab
      const matchSearch =
        !q || r.name.toLowerCase().includes(q) || r.ability?.toLowerCase().includes(q)
      return matchTeam && matchSearch
    })
  }, [roles, activeTab, search])

  const selectedIds = useMemo(() => new Set(script.map((r) => r.id)), [script])

  const grouped = useMemo(() => {
    if (activeTab !== 'all') return null
    return TEAMS_ORDER.map((team) => ({
      team,
      roles: filtered.filter((r) => r.team === team),
    })).filter((g) => g.roles.length > 0)
  }, [filtered, activeTab])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-3 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">📖</span>
          <h2 className="font-cinzel font-bold text-[var(--color-text-primary)] text-base">
            Character Catalogue
          </h2>
          <span className="ml-auto text-xs text-[var(--color-text-muted)] bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
            Trouble Brewing
          </span>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-sm">🔍</span>
          <input
            id="character-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search characters or abilities…"
            className="w-full bg-white/5 border border-[var(--color-border)] rounded-lg pl-8 pr-3 py-2 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-sm"
            >
              ✕
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {ALL_TABS.map((tab) => (
            <button
              key={tab.key}
              id={`tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`tab-btn ${activeTab === tab.key ? tab.activeClass : ''}`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
              {tab.key !== 'all' && (
                <span className="ml-1 opacity-60">({counts[tab.key] ?? 0})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Character list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {loading && (
          <div className="flex flex-col items-center justify-center h-40 gap-3">
            <div className="spinner" />
            <p className="text-sm text-[var(--color-text-muted)]">Loading characters…</p>
          </div>
        )}

        {error && (
          <div className="text-center py-10 flex flex-col items-center gap-3">
            <p className="text-red-400 text-sm">⚠ Failed to load: {error}</p>
            <button onClick={() => dispatch(fetchRoles())} className="btn-primary text-xs px-4 py-1.5">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-10">
            <p className="text-4xl mb-2">🔮</p>
            <p className="text-sm text-[var(--color-text-muted)]">No characters match your search.</p>
          </div>
        )}

        {!loading && !error && activeTab !== 'all' &&
          filtered.map((role) => (
            <CharacterCard
              key={role.id}
              role={role}
              selected={selectedIds.has(role.id)}
            />
          ))
        }

        {!loading && !error && activeTab === 'all' && grouped &&
          grouped.map(({ team, roles: teamRoles }) => {
            const cfg = getTeamConfig(team)
            return (
              <div key={team} className="mb-4">
                <div className="flex items-center gap-2 mb-2 sticky top-0 py-1"
                  style={{ background: 'var(--color-bg-panel)' }}>
                  <span className="text-[9px] opacity-40" style={{ color: cfg.color }}>✦</span>
                  <span className="font-cinzel text-[10px] font-bold tracking-widest uppercase flex-shrink-0"
                    style={{ color: cfg.color }}>
                    {cfg.label}
                  </span>
                  <div className="flex-1 h-px opacity-20" style={{ background: cfg.color }} />
                  <span className="text-[9px] opacity-40" style={{ color: cfg.color }}>✦</span>
                  <span className="text-[10px] text-[var(--color-text-muted)]">{teamRoles.length}</span>
                </div>
                <div className="space-y-2">
                  {teamRoles.map((role) => (
                    <CharacterCard
                      key={role.id}
                      role={role}
                      selected={selectedIds.has(role.id)}
                    />
                  ))}
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}
