import express from 'express'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { config } from 'dotenv'

// Load .env.local
config({ path: '.env.local' })

const app = express()
app.use(express.json())

const SYSTEM_PROMPT = `You are a Blood on the Clocktower script design expert. Analyse the following custom script for game balance. Consider: ratio of Townsfolk to Outsiders, Minion count and ability types, Demon strength relative to script size, information vs disruption balance, and any character synergies or conflicts that could make the game unfun. Give specific, actionable feedback.`

app.post('/api/analyse', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY not set in .env.local' })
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
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`)
})
