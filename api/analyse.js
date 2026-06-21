import { analyseScript } from '../server/analyseScript.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Gemini API key not configured on server.' })
  }

  const { script } = req.body
  if (!script || !Array.isArray(script) || script.length === 0) {
    return res.status(400).json({ error: 'No script provided.' })
  }

  try {
    const analysis = await analyseScript(script, apiKey)
    return res.status(200).json({ analysis })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Gemini API error.' })
  }
}
