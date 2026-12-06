import { useState } from 'react'
import StoryCard from './StoryCard.jsx'
import { MOODS, GENDER_FILTERS } from '../data/filters.js'
import { sortCharacters } from '../data/order.js'


export default function Home({ characters, onOpen, onCreate, onOpenLegal }) {
  const [query, setQuery] = useState('')
  const [mood, setMood] = useState('all')
  const [gender, setGender] = useState('all')

  const spotlight = characters.filter((c) => c.featured)

  const q = query.trim().toLowerCase()
  // Anime first, then games, then comics; series stay together (see data/order.js).
  const visible = sortCharacters(characters).filter((c) => {
    if (mood !== 'all' && !c.moods?.includes(mood)) return false
    if (gender !== 'all' && c.gender !== gender) return false
    if (!q) return true
    const haystack = [c.name, c.role, c.genre, c.storyTitle, ...(c.tags || [])].join(' ').toLowerCase()
    return haystack.includes(q)
  })

  return (
    <main className="home">
      <section className="hero">
        <h1 className="hero-title">ვისთან გაატარებ ამ საღამოს?</h1>
        <p className="hero-lead">
          აირჩიე პერსონაჟი, გადაწყვიტე, როგორი იქნება თქვენი ურთიერთობა, და ისტორია პირველივე შეტყობინებიდან დაიწყება.
        </p>
        <label className="search">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="მოძებნე სახელით, სერიალით ან თამაშით"
            aria-label="პერსონაჟის ძებნა"
          />
        </label>
      </section>

      {spotlight.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>დღეს საღამოს</h2>
          </div>
          <div className="spotlight-grid">
            {spotlight.map((c) => (
              <StoryCard key={c.id} character={c} variant="spotlight" onOpen={onOpen} />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <h2>ყველა პერსონაჟი</h2>
        </div>

        <div className="filter-row">
          <span className="filter-label">განწყობა:</span>
          {MOODS.map((m) => (
            <button
              key={m.id}
              className={'pill' + (mood === m.id ? ' is-active' : '')}
              aria-pressed={mood === m.id}
              onClick={() => setMood(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="filter-row">
          <span className="filter-label">სქესი:</span>
          {GENDER_FILTERS.map((g) => (
            <button
              key={g.id}
              className={'pill' + (gender === g.id ? ' is-active' : '')}
              aria-pressed={gender === g.id}
              onClick={() => setGender(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="story-grid">
          <article className="create-card">
            <span className="create-plus" aria-hidden="true">+</span>
            <h3>შექმენი შენი იდეალური პერსონაჟი</h3>
            <p>გყავს საყვარელი გამოგონილი პერსონაჟი? ჩაწერე სახელი, აღწერე ხასიათი და ისტორია მაშინვე დაიწყება.</p>
            <button className="btn-outline" onClick={onCreate}>პერსონაჟის შექმნა</button>
          </article>

          {visible.map((c) => (
            <StoryCard key={c.id} character={c} onOpen={onOpen} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="empty">ასეთი პერსონაჟი ვერ მოიძებნა. სცადე სხვა სიტყვა ან მოხსენი ფილტრები.</p>
        )}
      </section>

      <footer className="site-footer">
        <span>Story Chat · მხოლოდ 18+</span>
        <button type="button" className="text-link" onClick={onOpenLegal}>კონფიდენციალურობა და წესები</button>
      </footer>
    </main>
  )
}
