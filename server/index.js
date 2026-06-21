import express from 'express'
import { config } from 'dotenv'
import { analyseScript } from './analyseScript.js'

config({ path: '.env.local' })

const app = express()
app.use(express.json())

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
    const analysis = await analyseScript(script, apiKey)
    return res.status(200).json({ analysis })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Gemini API error.' })
  }
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`)
})
