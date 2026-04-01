import { useState } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'

const SYSTEM_PROMPT = `You are a Blood on the Clocktower script design expert. Analyse the following custom script for game balance. Consider: ratio of Townsfolk to Outsiders, Minion count and ability types, Demon strength relative to script size, information vs disruption balance, and any character synergies or conflicts that could make the game unfun. Give specific, actionable feedback.`

export default function AnalysisPanel({ script, apiKey }) {
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function runAnalysis() {
    if (!script.length) return
    if (!apiKey?.trim()) {
      setError('Please enter your Gemini API key above.')
      return
    }

    setLoading(true)
    setError('')
    setAnalysis('')

    try {
      const genAI = new GoogleGenerativeAI(apiKey.trim())
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

      const scriptSummary = script
        .map((r) => `- ${r.name} (${r.team}): ${r.ability}`)
        .join('\n')

      const prompt = `${SYSTEM_PROMPT}\n\nScript (${script.length} characters):\n${scriptSummary}`

      const result = await model.generateContent(prompt)
      const text = result.response.text()
      setAnalysis(text)
    } catch (err) {
      setError(err.message || 'Gemini API error. Check your key.')
    } finally {
      setLoading(false)
    }
  }

  if (!analysis && !loading && !error) return null

  return (
    <div className="analysis-box mx-4 mb-3 p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">🔮</span>
        <h3 className="font-cinzel font-bold text-sm text-[var(--color-accent-bright)]">
          AI Balance Analysis
        </h3>
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
          <div className="spinner" />
          <span>Analysing your script with Gemini…</span>
        </div>
      )}

      {error && (
        <p className="text-red-400 text-sm">⚠ {error}</p>
      )}

      {analysis && (
        <div className="text-sm text-[var(--color-text-secondary)] whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto">
          {analysis}
        </div>
      )}
    </div>
  )
}
