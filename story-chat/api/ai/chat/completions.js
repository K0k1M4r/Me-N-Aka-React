// This file runs on Vercel's server, not in the browser.
// The browser sends its chat request here, and this forwards it to OpenRouter
// with your secret key added. Testers never see the key.
//
// Set these in Vercel → your project → Settings → Environment Variables:
//   OPENROUTER_API_KEY  your OpenRouter key (best: a separate key with its own credit limit)
//   TESTER_PASSWORD     the password you give your testers

// Only these models can be used through the site, so nobody can switch to an expensive one.
// The first one is used if the site asks for a model that isn't on the list.
const ALLOWED_MODELS = [
  'google/gemini-3.6-flash',
  'google/gemini-3.1-flash-lite',
]

// The highest reply length allowed per message (keeps the cost of one reply small).
const MAX_TOKENS_LIMIT = 4000

// Gives the AI up to 60 seconds to answer before Vercel stops waiting.
export const config = { maxDuration: 60 }

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Only POST is allowed.' } })
  }

  const password = process.env.TESTER_PASSWORD
  if (password && req.headers['x-tester-password'] !== password) {
    return res.status(401).json({ error: { code: 'tester_password', message: 'Wrong tester password.' } })
  }

  const key = process.env.OPENROUTER_API_KEY
  if (!key) {
    return res.status(500).json({ error: { message: 'OPENROUTER_API_KEY is not set on Vercel.' } })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const safeBody = {
    ...body,
    model: ALLOWED_MODELS.includes(body.model) ? body.model : ALLOWED_MODELS[0],
    max_tokens: Math.min(Number(body.max_tokens) || 1500, MAX_TOKENS_LIMIT),
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'X-Title': 'Story Chat',
      },
      body: JSON.stringify(safeBody),
    })
    const text = await upstream.text()
    res.status(upstream.status).setHeader('Content-Type', 'application/json').send(text)
  } catch {
    res.status(502).json({ error: { message: 'Could not reach OpenRouter.' } })
  }
}
