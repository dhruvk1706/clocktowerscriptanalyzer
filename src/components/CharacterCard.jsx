'use client'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { getTeamConfig, getTokenUrl } from '../utils/constants'
import { toggleRole } from '../store/scriptSlice'

export default function CharacterCard({ role, selected }) {
  const dispatch = useDispatch()
  const cfg = getTeamConfig(role.team)
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <button
      id={`char-${role.id}`}
      onClick={() => dispatch(toggleRole(role))}
      className={`char-card w-full text-left p-3 flex items-start gap-3 ${selected ? `selected-${role.team}` : ''}`}
      aria-pressed={selected}
      title={role.ability}
    >
      {/* Token icon */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden bg-slate-800 border border-white/10 flex items-center justify-center">
        {imgFailed ? (
          <span className="text-lg">{cfg.icon}</span>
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
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{role.name}</span>
          {selected && (
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 ${cfg.badgeClass}`}>
              ✓ Added
            </span>
          )}
        </div>
        <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed">
          {role.ability}
        </p>
      </div>
    </button>
  )
}
