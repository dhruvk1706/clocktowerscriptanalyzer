import { useMemo } from 'react'
import { getTeamConfig, getTokenUrl, TEAMS_ORDER } from '../utils/constants'

function ScriptEntry({ role, onRemove }) {
  const cfg = getTeamConfig(role.team)

  return (
    <div className="script-entry group">
      {/* Token */}
      <div className="flex-shrink-0 w-9 h-9 rounded-full overflow-hidden bg-slate-800 border border-white/10">
        <img
          src={getTokenUrl(role.id)}
          alt={role.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.innerHTML = `<span class="flex items-center justify-center w-full h-full text-base">${cfg.icon}</span>`
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
            {role.name}
          </span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 ${cfg.badgeClass}`}>
            {cfg.label}
          </span>
        </div>
        <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-1 leading-relaxed mt-0.5">
          {role.ability}
        </p>
      </div>

      {/* Remove */}
      <button
        onClick={() => onRemove(role)}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-text-muted)] hover:text-red-400 text-lg leading-none"
        title="Remove from script"
      >
        ×
      </button>
    </div>
  )
}

export default function ScriptPanel({ script, onRemove }) {
  const counts = useMemo(() => {
    const c = {}
    TEAMS_ORDER.forEach((t) => { c[t] = script.filter((r) => r.team === t).length })
    return c
  }, [script])

  const grouped = useMemo(() =>
    TEAMS_ORDER.map((team) => ({
      team,
      roles: script.filter((r) => r.team === team),
    })).filter((g) => g.roles.length > 0),
  [script])

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-3 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">📜</span>
          <h2 className="font-cinzel font-bold text-[var(--color-text-primary)] text-base">
            My Script
          </h2>
          <span className="ml-auto text-xs font-bold text-[var(--color-accent)]">
            {script.length} {script.length === 1 ? 'character' : 'characters'}
          </span>
        </div>

        {/* Live count bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {TEAMS_ORDER.map((team) => {
            const cfg = getTeamConfig(team)
            return (
              <div key={team} className="flex items-center gap-1.5">
                <span className={`count-pill ${cfg.countClass}`}>{counts[team]}</span>
                <span className="text-xs text-[var(--color-text-muted)]">{cfg.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Script entries */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {script.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 pb-12">
            <div className="text-5xl opacity-20">📜</div>
            <p className="text-sm text-[var(--color-text-muted)] text-center">
              Click characters on the left to add them to your script.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {grouped.map(({ team, roles }) => {
              const cfg = getTeamConfig(team)
              return (
                <div key={team}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold tracking-widest uppercase"
                      style={{ color: cfg.color }}>
                      {cfg.icon} {cfg.label}
                    </span>
                    <div className="flex-1 h-px bg-white/5" />
                    <span className="text-xs text-[var(--color-text-muted)]">{roles.length}</span>
                  </div>
                  <div className="space-y-2">
                    {roles.map((role) => (
                      <ScriptEntry key={role.id} role={role} onRemove={onRemove} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
