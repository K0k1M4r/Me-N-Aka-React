// Receives reports when a user flags an AI reply (runs on Vercel's server).
// Every report shows up in Vercel → your project → Logs (search for "REPORT").
// Optional: set REPORT_WEBHOOK_URL in Vercel's Environment Variables to a Discord
// channel webhook, and each report is also posted to that channel.

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const report = {
    characterId: String(body.characterId || '').slice(0, 60),
    reason: String(body.reason || '').slice(0, 100),
    mode: String(body.mode || '').slice(0, 100),
    text: String(body.text || '').slice(0, 2000),
    at: new Date().toISOString(),
  }

  console.warn('REPORT', JSON.stringify(report))

  const webhook = process.env.REPORT_WEBHOOK_URL
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `🚩 Report: ${report.reason}\nCharacter: ${report.characterId} (${report.mode})\n\`\`\`${report.text.slice(0, 1500)}\`\`\``,
        }),
      })
    } catch {
      // The report is still in the logs even if the webhook fails.
    }
  }

  res.status(200).json({ ok: true })
}
