import Cover from './Cover.jsx'

// A tall portrait card. The whole card is clickable (the button stretches over it).
// variant="spotlight" = bigger featured card with a quote, variant="grid" = normal card.
export default function StoryCard({ character: c, variant = 'grid', onOpen }) {
  const isSpotlight = variant === 'spotlight'
  // "ანიმე: One Piece" → "One Piece" (the category tabs already say anime/comics/games)
  const series = c.genre.includes(':') ? c.genre.split(':').slice(1).join(':').trim() : c.genre

  return (
    <article
      className={'story-card story-card-' + variant}
      style={{ '--c1': c.colors[0], '--c2': c.colors[1] }}
    >
      <Cover character={c}>
        <span className="genre-pill">{series}</span>
        <div className="cover-caption">
          <span className="cover-name">{c.name}</span>
          <span className="cover-role">{c.role}</span>
        </div>
      </Cover>

      <div className="story-body">
        <h3 className="story-title">{c.storyTitle}</h3>
        {isSpotlight && c.quote && <blockquote className="story-quote">„{c.quote}“</blockquote>}
        <button className="story-open" onClick={() => onOpen(c.id)} aria-label={`${c.name}: ისტორიის დაწყება`}>
          დაწყება
        </button>
      </div>
    </article>
  )
}
