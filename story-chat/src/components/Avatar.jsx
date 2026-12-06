import { useState } from 'react'

// Small round portrait in the chat header: the character's picture if there is one,
// otherwise a gradient with their first letter.
export default function Avatar({ character, size = 40 }) {
  const src = character.image || (character.custom ? null : `/characters/${character.id}.jpg`)
  const [failed, setFailed] = useState(false)
  const [a, b] = character.colors
  const showPhoto = src && !failed

  return (
    <div
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.45, background: `linear-gradient(150deg, ${a}, ${b})`, overflow: 'hidden' }}
      aria-hidden="true"
    >
      {showPhoto ? (
        <img src={src} alt="" onError={() => setFailed(true)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
      ) : (
        character.name.charAt(0)
      )}
    </div>
  )
}
