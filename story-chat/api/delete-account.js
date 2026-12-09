import { createClient } from '@supabase/supabase-js'

// Deletes the logged-in user's account and, with it, all their saved data.
// Needs these on Vercel (Settings → Environment Variables):
//   SUPABASE_SECRET_KEY = the secret key from Supabase → Project Settings → API Keys
//   SUPABASE_URL        = optional, the project URL (the one below is used otherwise)
const URL = process.env.SUPABASE_URL || 'https://jusdvjvhapoagjphehsb.supabase.co'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' })
  const secret = process.env.SUPABASE_SECRET_KEY
  if (!secret) return res.status(500).json({ error: 'not_configured' })

  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ error: 'no_token' })

  const admin = createClient(URL, secret, { auth: { persistSession: false } })

  // Check who is asking, using their login token.
  const { data, error } = await admin.auth.getUser(token)
  if (error || !data?.user) return res.status(401).json({ error: 'bad_token' })

  // Deleting the account also deletes their rows (on delete cascade).
  const { error: delError } = await admin.auth.admin.deleteUser(data.user.id)
  if (delError) return res.status(500).json({ error: 'delete_failed' })

  return res.status(200).json({ ok: true })
}
