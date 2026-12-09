import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

// Supabase sends its error messages in English; these are the common ones in Georgian.
function georgianError(error) {
  const m = (error?.message || '').toLowerCase()
  if (m.includes('invalid login credentials')) return 'ელფოსტა ან პაროლი არასწორია.'
  if (m.includes('email not confirmed')) return 'ჯერ ელფოსტა დაადასტურე: გახსენი წერილი, რომელიც გამოგიგზავნეთ, და დააჭირე ბმულს.'
  if (m.includes('already registered') || m.includes('already been registered')) return 'ეს ელფოსტა უკვე დარეგისტრირებულია. სცადე შესვლა.'
  if (m.includes('password') && (m.includes('6') || m.includes('short') || m.includes('weak'))) return 'პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს.'
  if (m.includes('rate limit') || m.includes('too many')) return 'ძალიან ბევრი მცდელობაა. ცოტა ხანში ისევ სცადე.'
  if (m.includes('invalid') && m.includes('email')) return 'ელფოსტის მისამართი არასწორია.'
  if (m.includes('fetch') || m.includes('network')) return 'კავშირი ვერ დამყარდა. შეამოწმე ინტერნეტი.'
  return 'რაღაც არ გამოვიდა. ცოტა ხანში ისევ სცადე.'
}

// The login screen. Modes:
// 'login'      — email + password
// 'signup'     — new account
// 'forgot'     — send a password reset email
// 'newPassword'— shown after clicking the reset link in the email
export default function AuthScreen({ recovering = false, onPasswordChanged, onOpenLegal }) {
  const [mode, setMode] = useState(recovering ? 'newPassword' : 'login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)

  function switchTo(next) {
    setMode(next)
    setError(null)
    setNotice(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
        // App notices the login by itself.
      } else if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        })
        if (error) throw error
        if (!data.session) {
          setNotice('თითქმის მზადაა! ელფოსტაზე წერილი გამოგიგზავნეთ. გახსენი და დააჭირე ბმულს, რომ ანგარიში დაადასტურო.')
        }
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin,
        })
        if (error) throw error
        setNotice('თუ ეს ელფოსტა დარეგისტრირებულია, წერილს მიიღებ ახალი პაროლის დასაყენებლად.')
      } else if (mode === 'newPassword') {
        const { error } = await supabase.auth.updateUser({ password })
        if (error) throw error
        onPasswordChanged?.()
      }
    } catch (err) {
      setError(georgianError(err))
    } finally {
      setBusy(false)
    }
  }

  const titles = {
    login: 'კეთილი დაბრუნება.',
    signup: 'შექმენი ანგარიში.',
    forgot: 'პაროლი დაგავიწყდა?',
    newPassword: 'ახალი პაროლი',
  }
  const leads = {
    login: 'შედი, რომ შენი ისტორიები ნებისმიერი მოწყობილობიდან გააგრძელო.',
    signup: 'ანგარიშით შენი ჩატები და პერსონაჟები ყველა მოწყობილობაზე შეინახება.',
    forgot: 'ჩაწერე ელფოსტა და ახალი პაროლის დასაყენებელ ბმულს გამოგიგზავნით.',
    newPassword: 'მოიფიქრე ახალი პაროლი, მინიმუმ 6 სიმბოლო.',
  }
  const buttons = { login: 'შესვლა', signup: 'რეგისტრაცია', forgot: 'ბმულის გაგზავნა', newPassword: 'პაროლის შენახვა' }

  const needsEmail = mode !== 'newPassword'
  const needsPassword = mode !== 'forgot'
  const canSubmit = (!needsEmail || email.trim()) && (!needsPassword || password.length >= 6)

  return (
    <main className="gate">
      <span className="eyebrow-pill">✦ Story Chat</span>
      <h1 className="gate-title">{titles[mode]}</h1>
      <p className="gate-lead">{leads[mode]}</p>

      <form className="gate-form" onSubmit={handleSubmit}>
        {needsEmail && (
          <label className="field">
            <span>ელფოსტა</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </label>
        )}

        {needsPassword && (
          <label className="field">
            <span>{mode === 'newPassword' ? 'ახალი პაროლი' : 'პაროლი'}</span>
            <input
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="მინიმუმ 6 სიმბოლო"
            />
          </label>
        )}

        {error && <p className="form-problem" role="alert">{error}</p>}
        {notice && <p className="auth-notice" role="status">{notice}</p>}

        <button className="btn-primary" disabled={!canSubmit || busy}>
          {busy ? 'ერთი წამით…' : buttons[mode]}
        </button>

        <div className="auth-switch">
          {mode === 'login' && (
            <>
              <button type="button" className="text-link" onClick={() => switchTo('signup')}>ანგარიში არ გაქვს? დარეგისტრირდი</button>
              <button type="button" className="text-link" onClick={() => switchTo('forgot')}>პაროლი დაგავიწყდა?</button>
            </>
          )}
          {(mode === 'signup' || mode === 'forgot') && (
            <button type="button" className="text-link" onClick={() => switchTo('login')}>უკვე გაქვს ანგარიში? შედი</button>
          )}
        </div>

        {mode === 'signup' && (
          <p className="legal-note">
            რეგისტრაციით ეთანხმები{' '}
            <button type="button" className="text-link" onClick={onOpenLegal}>წესებს და კონფიდენციალურობის პოლიტიკას</button>.
          </p>
        )}
      </form>
    </main>
  )
}
