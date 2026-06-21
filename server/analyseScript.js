import { GoogleGenerativeAI } from '@google/generative-ai'

const SYSTEM_PROMPT = `You are a Blood on the Clocktower script design expert. Analyse the following custom script for game balance. Consider: ratio of Townsfolk to Outsiders, Minion count and ability types, Demon strength relative to script size, information vs disruption balance, and any character synergies or conflicts that could make the game unfun. Give specific, actionable feedback.`

const MAX_CHARACTERS = 40

export async function analyseScript(script, apiKey) {
  const safeScript = script.slice(0, MAX_CHARACTERS)

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const scriptSummary = safeScript
    .map((r) => `- ${r.name} (${r.team}): ${r.ability}`)
    .join('\n')

  const prompt = `${SYSTEM_PROMPT}\n\nScript (${safeScript.length} characters):\n${scriptSummary}`
  const result = await model.generateContent(prompt)
  return result.response.text()
}
