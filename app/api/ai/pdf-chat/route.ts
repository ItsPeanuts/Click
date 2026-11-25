import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { orgAiDisabled } from '@/lib/session'

export const runtime = 'nodejs'
export const maxDuration = 60

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  if (await orgAiDisabled(req)) {
    return NextResponse.json(
      { error: 'AI-functies zijn uitgeschakeld door de beheerder van je organisatie.' },
      { status: 403 }
    )
  }

  try {
    const body = (await req.json()) as {
      text?: string
      messages?: { role: 'user' | 'assistant'; content: string }[]
    }
    const text = (body.text || '').slice(0, 20000)
    const messages = (body.messages || []).filter(
      (m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string'
    )
    if (!text || messages.length === 0) {
      return NextResponse.json({ error: 'Ontbrekende gegevens' }, { status: 400 })
    }

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: `Je bent een behulpzame assistent die vragen beantwoordt over het onderstaande document. Baseer je antwoord uitsluitend op de inhoud van het document. Staat het antwoord er niet in, zeg dat dan eerlijk. Antwoord in dezelfde taal als de vraag.\n\nDOCUMENT:\n${text}`,
      messages: messages.slice(-12),
    })

    const reply = response.content[0].type === 'text' ? response.content[0].text : ''
    return NextResponse.json({ reply })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (
      msg.includes('credit') || msg.includes('billing') || msg.includes('insufficient') ||
      (err instanceof Anthropic.APIError && (err.status === 402 || err.status === 429)) ||
      err instanceof Anthropic.AuthenticationError
    ) {
      return NextResponse.json({ error: 'AI is tijdelijk niet beschikbaar. Probeer het later opnieuw.' }, { status: 503 })
    }
    console.error('pdf-chat error:', err)
    return NextResponse.json({ error: 'Er ging iets mis' }, { status: 500 })
  }
}
