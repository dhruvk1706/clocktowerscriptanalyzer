import { useState, useCallback } from 'react'
import { useRoles } from './hooks/useRoles'
import CataloguePanel from './components/CataloguePanel'
import ScriptPanel from './components/ScriptPanel'
import BottomBar from './components/BottomBar'

export default function App() {
  const { roles, loading, error } = useRoles()
  const [script, setScript] = useState([])
  const [analysis, setAnalysis] = useState('')
  const [analysisError, setAnalysisError] = useState('')

  const handleToggle = useCallback((role) => {
    setScript((prev) => {
      const exists = prev.find((r) => r.id === role.id)
      return exists ? prev.filter((r) => r.id !== role.id) : [...prev, role]
    })
  }, [])

  const handleRemove = useCallback((role) => {
    setScript((prev) => prev.filter((r) => r.id !== role.id))
  }, [])

  const handleAnalysis = useCallback((text, err) => {
    setAnalysis(text)
    setAnalysisError(err)
  }, [])

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: 'var(--color-bg-deep)' }}>

      {/* ── Top header ─────────────────────────────────────────── */}
      <header
        className="flex-shrink-0 flex items-center gap-4 px-6 py-3 border-b border-[var(--color-border)]"
        style={{ background: 'var(--color-bg-mid)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg,#7c3aed,#4c1d95)', boxShadow: '0 0 16px rgba(139,92,246,0.5)' }}>
            🩸
          </div>
          <div>
            <h1 className="font-cinzel font-bold text-[var(--color-text-primary)] text-base leading-none">
              Blood on the Clocktower
            </h1>
            <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
              Script Builder — Trouble Brewing
            </p>
          </div>
        </div>

        {/* Decorative edition badge */}
        <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-gold)]/30"
          style={{ background: 'rgba(245,158,11,0.07)' }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--color-gold)' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--color-gold)' }}>Trouble Brewing</span>
        </div>
      </header>

      {/* ── Main content area ─────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden gap-0">

        {/* Left — Catalogue */}
        <div
          className="w-[52%] flex flex-col overflow-hidden border-r border-[var(--color-border)]"
          style={{ background: 'var(--color-bg-panel)' }}
        >
          <CataloguePanel
            roles={roles}
            loading={loading}
            error={error}
            script={script}
            onToggle={handleToggle}
          />
        </div>

        {/* Right — Script + Analysis */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ background: 'var(--color-bg-panel)' }}
        >
          <ScriptPanel script={script} onRemove={handleRemove} />

          {/* Inline analysis result */}
          {(analysis || analysisError) && (
            <div className="flex-shrink-0 mx-4 mb-3 p-4 rounded-xl"
              style={{
                background: 'rgba(139,92,246,0.06)',
                border: '1px solid rgba(139,92,246,0.25)',
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span>🔮</span>
                <h3 className="font-cinzel font-bold text-sm text-[var(--color-accent-bright)]">
                  AI Balance Analysis
                </h3>
              </div>
              {analysisError
                ? <p className="text-red-400 text-sm">⚠ {analysisError}</p>
                : (
                  <div className="text-sm text-[var(--color-text-secondary)] whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto pr-1">
                    {analysis}
                  </div>
                )
              }
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────── */}
      <BottomBar
        script={script}
        onAnalysis={handleAnalysis}
      />
    </div>
  )
}
