import { useState } from 'react'

// The picture area of a card.
// It looks for a picture in public/characters/ named after the character's id,
// for example public/characters/naruto.jpg. If there is no picture (or it fails
// to load), the colored gradient with the big letter is shown instead.
// You can also set image: '/characters/something.png' on a character to use another file.
export default function Cover({ character, className = '', children }) {
  const src = character.image || (character.custom ? null : `/characters/${character.id}.jpg`)
  const [failed, setFailed] = useState(false)
  const showPhoto = src && !failed
  const style = { '--c1': character.colors[0], '--c2': character.colors[1] }

  return (
    <div className={'cover-art ' + (showPhoto ? 'has-image ' : '') + className} style={style}>
      {showPhoto ? (
        <img className="cover-photo" src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="cover-monogram" aria-hidden="true">{character.name.charAt(0)}</span>
      )}
      <div className="cover-shade" aria-hidden="true" />
      {children}
    </div>
  )
}
