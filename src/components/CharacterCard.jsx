import { getTeamConfig, getTokenUrl } from '../utils/constants'

export default function CharacterCard({ role, selected, onToggle }) {
  const cfg = getTeamConfig(role.team)

  return (
    <button
      id={`char-${role.id}`}
      onClick={() => onToggle(role)}
      className={`char-card w-full text-left p-3 flex items-start gap-3 ${selected ? 'selected' : ''}`}
      aria-pressed={selected}
      title={role.ability}
    >
      {/* Token icon */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden bg-slate-800 border border-white/10">
        <img
          src={getTokenUrl(role.id)}
          alt={role.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.innerHTML = `<span class="flex items-center justify-center w-full h-full text-lg">${cfg.icon}</span>`
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{role.name}</span>
          {selected && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/30 text-violet-300 border border-violet-500/40 flex-shrink-0">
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
