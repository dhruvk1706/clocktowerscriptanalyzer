'use client'
import { useMemo, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getTeamConfig, getTokenUrl, TEAMS_ORDER } from '../utils/constants'
import { removeRole } from '../store/scriptSlice'

function ScriptEntry({ role }) {
  const dispatch = useDispatch()
  const cfg = getTeamConfig(role.team)
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="script-entry group">
      {/* Token */}
      <div className="flex-shrink-0 w-9 h-9 rounded-full overflow-hidden bg-slate-800 border border-white/10 flex items-center justify-center">
        {imgFailed ? (
          <span className="text-base">{cfg.icon}</span>
        ) : (
          <img
            src={getTokenUrl(role.id)}
            alt={role.name}
            className="w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        )}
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
        onClick={() => dispatch(removeRole(role.id))}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-text-muted)] hover:text-red-400 text-lg leading-none"
        title="Remove from script"
      >
        ×
      </button>
    </div>
  )
}

export default function ScriptPanel() {
  const script = useSelector((s) => s.script)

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
                    <span className="text-[9px] opacity-40" style={{ color: cfg.color }}>✦</span>
                    <span className="font-cinzel text-[10px] font-bold tracking-widest uppercase flex-shrink-0"
                      style={{ color: cfg.color }}>
                      {cfg.label}
                    </span>
                    <div className="flex-1 h-px opacity-20" style={{ background: cfg.color }} />
                    <span className="text-[9px] opacity-40" style={{ color: cfg.color }}>✦</span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">{roles.length}</span>
                  </div>
                  <div className="space-y-2">
                    {roles.map((role) => (
                      <ScriptEntry key={role.id} role={role} />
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
