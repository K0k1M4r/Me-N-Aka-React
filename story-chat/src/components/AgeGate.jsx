import { useState } from 'react'
import { GENDERS } from '../data/profile.js'

const MONTHS = [
  'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
  'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი',
]

// Full years since the date of birth.
function ageFrom(day, month, year) {
  const today = new Date()
  let age = today.getFullYear() - year
  const hadBirthday = today.getMonth() > month || (today.getMonth() === month && today.getDate() >= day)
  if (!hadBirthday) age -= 1
  return age
}

// First screen (name, how to be addressed, date of birth for the 18+ check).
// Also used to edit the profile later. The date of birth itself is never saved,
// only the fact that the person is 18 or older.
export default function AgeGate({ initial, email, onEnter, onDeleteData, onOpenLegal, onLogout, onCancel }) {
  const [name, setName] = useState(initial?.name || '')
  const [pronouns, setPronouns] = useState(initial?.pronouns || 'they/them')
  const [day, setDay] = useState('')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')
  const [tooYoung, setTooYoung] = useState(false)

  const needsAgeCheck = !initial?.adultVerified
  const dateFilled = day !== '' && month !== '' && year !== ''
  const canEnter = name.trim() && (!needsAgeCheck || dateFilled)

  const thisYear = new Date().getFullYear()
  const years = Array.from({ length: 100 }, (_, i) => thisYear - i)

  function handleSubmit(e) {
    e.preventDefault()
    if (!canEnter) return
    if (needsAgeCheck && ageFrom(Number(day), Number(month), Number(year)) < 18) {
      setTooYoung(true)
      return
    }
    onEnter({ name: name.trim(), pronouns, adultVerified: true })
  }

  if (tooYoung) {
    return (
      <main className="gate">
        <h1 className="gate-title">ბოდიში, ეს საიტი მხოლოდ 18 წლის და უფროსი ასაკის ადამიანებისთვისაა.</h1>
        <p className="gate-lead">დაბრუნდი, როცა 18 წლის გახდები.</p>
      </main>
    )
  }

  return (
    <main className="gate">
      {onCancel && (
        <button type="button" className="btn-ghost gate-back" onClick={onCancel}>უკან</button>
      )}
      <span className="eyebrow-pill">✦ Story Chat</span>
      <h1 className="gate-title">{initial ? 'შენი პროფილი' : 'შენი ისტორია აქ იწყება.'}</h1>
      <p className="gate-lead">პერსონაჟები ყველა ისტორიაში შენს სახელს გამოიყენებენ და ისე მოგმართავენ, როგორც აქ აირჩევ.</p>

      <form className="gate-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>რა გქვია?</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="შენი სახელი" />
        </label>

        <fieldset className="field">
          <span>როგორ მოგმართონ პერსონაჟებმა?</span>
          <div className="pronoun-row">
            {GENDERS.map((g) => (
              <button
                type="button"
                key={g.value}
                className={'pill pill-boxed' + (pronouns === g.value ? ' is-active' : '')}
                aria-pressed={pronouns === g.value}
                onClick={() => setPronouns(g.value)}
              >
                {g.label}
              </button>
            ))}
          </div>
        </fieldset>

        {needsAgeCheck && (
          <fieldset className="field">
            <span>დაბადების თარიღი</span>
            <div className="dob-row">
              <select value={day} onChange={(e) => setDay(e.target.value)} aria-label="დღე">
                <option value="">დღე</option>
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="თვე">
                <option value="">თვე</option>
                {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
              </select>
              <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="წელი">
                <option value="">წელი</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <small className="field-hint">საიტი მხოლოდ 18+ ასაკისთვისაა. თარიღს არ ვინახავთ, მხოლოდ ვამოწმებთ.</small>
          </fieldset>
        )}

        <button className="btn-primary" disabled={!canEnter}>{initial && !needsAgeCheck ? 'შენახვა' : 'დაწყება'}</button>

        <p className="legal-note">
          გაგრძელებით ეთანხმები{' '}
          <button type="button" className="text-link" onClick={onOpenLegal}>წესებს და კონფიდენციალურობის პოლიტიკას</button>.
        </p>
      </form>

      {email && (
        <div className="account-box">
          <p>შესული ხარ როგორც <strong>{email}</strong></p>
          {onLogout && (
            <button type="button" className="btn-ghost" onClick={onLogout}>ანგარიშიდან გასვლა</button>
          )}
        </div>
      )}

      {initial && onDeleteData && (
        <div className="danger-zone">
          <p>შეგიძლია სამუდამოდ წაშალო შენი ანგარიში და ყველაფერი, რაც მასში ინახება: პროფილი, ყველა ჩატი და შენი პერსონაჟები.</p>
          <button
            type="button"
            className="btn-danger"
            onClick={() => {
              if (confirm('ნამდვილად გინდა ანგარიშის და ყველა მონაცემის წაშლა? ამის დაბრუნება შეუძლებელია.')) onDeleteData()
            }}
          >
            ანგარიშის და ყველა მონაცემის წაშლა
          </button>
        </div>
      )}
    </main>
  )
}
