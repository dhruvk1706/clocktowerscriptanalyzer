import { GoogleGenerativeAI } from '@google/generative-ai'

const SYSTEM_PROMPT = `You are a Blood on the Clocktower script design expert. Analyse the following custom script for game balance. Consider: ratio of Townsfolk to Outsiders, Minion count and ability types, Demon strength relative to script size, information vs disruption balance, and any character synergies or conflicts that could make the game unfun. Give specific, actionable feedback.`

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // API key lives ONLY here, server-side — never sent to the browser
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Gemini API key not configured on server.' })
  }

  const { script } = req.body
  if (!script || !Array.isArray(script) || script.length === 0) {
    return res.status(400).json({ error: 'No script provided.' })
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

    const scriptSummary = script
      .map((r) => `- ${r.name} (${r.team}): ${r.ability}`)
      .join('\n')

    const prompt = `${SYSTEM_PROMPT}\n\nScript (${script.length} characters):\n${scriptSummary}`
    const result = await model.generateContent(prompt)
    const text = result.response.text()

    return res.status(200).json({ analysis: text })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Gemini API error.' })
  }
}
