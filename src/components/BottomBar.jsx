import { useState, useCallback } from 'react'
import { exportScriptPDF } from '../utils/exportPDF'

export default function BottomBar({ script, onAnalysis }) {
  const [loading, setLoading] = useState(false)
  const [exportLoading, setExportLoading] = useState(false)

  const handleAnalyse = useCallback(async () => {
    if (!script.length) return

    setLoading(true)
    onAnalysis('', '')

    try {
      const res = await fetch('/api/analyse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script }),
      })

      const data = await res.json()

      if (!res.ok) {
        onAnalysis('', data.error || 'Server error.')
      } else {
        onAnalysis(data.analysis, '')
      }
    } catch (err) {
      onAnalysis('', 'Could not reach analysis server. Are you running via `vercel dev`?')
    } finally {
      setLoading(false)
    }
  }, [script, onAnalysis])

  const handleExport = useCallback(() => {
    if (!script.length) return
    setExportLoading(true)
    setTimeout(() => {
      exportScriptPDF(script)
      setExportLoading(false)
    }, 100)
  }, [script])

  return (
    <div className="flex-shrink-0 border-t border-[var(--color-border)] bg-[var(--color-bg-mid)] px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          id="analyse-button"
          onClick={handleAnalyse}
          disabled={loading || !script.length}
          className="btn-primary flex items-center gap-2"
        >
          {loading ? <><div className="spinner" />Analysing…</> : '🔮 Analyse Balance'}
        </button>

        <button
          id="export-pdf-button"
          onClick={handleExport}
          disabled={exportLoading || !script.length}
          className="btn-gold flex items-center gap-2"
        >
          {exportLoading ? <><div className="spinner" />Exporting…</> : '📄 Export PDF'}
        </button>

        <span className="ml-auto text-xs text-[var(--color-text-muted)]">
          {script.length === 0
            ? 'Add characters to get started'
            : `${script.length} character${script.length !== 1 ? 's' : ''} in script`}
        </span>
      </div>
    </div>
  )
}
