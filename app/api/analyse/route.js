import { NextResponse } from 'next/server'
import { analyseScript } from '../../../server/analyseScript'

export async function POST(request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'Gemini API key not configured on server.' }, { status: 500 })
  }

  const body = await request.json()
  const { script } = body
  if (!script || !Array.isArray(script) || script.length === 0) {
    return NextResponse.json({ error: 'No script provided.' }, { status: 400 })
  }

  try {
    const analysis = await analyseScript(script, apiKey)
    return NextResponse.json({ analysis })
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Gemini API error.' }, { status: 500 })
  }
}
