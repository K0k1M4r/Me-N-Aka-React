// The order characters appear in on the home page.
// Anime first, then games. Each series stays together,
// series are sorted by popularity, and so are the characters inside each series.
// A character missing from this list (for example one the user created) goes at the end.
export const CHARACTER_ORDER = [
  // ---------- Anime ----------
  // Naruto
  'naruto', 'sasuke', 'kakashi', 'itachi', 'sakura', 'hinata', 'tsunade',
  // One Piece
  'luffy', 'zoro', 'nami', 'sanji', 'robin', 'ace', 'law', 'shanks', 'hancock',
  // Attack on Titan
  'levi', 'eren', 'mikasa', 'erwin', 'hange',
  // Jujutsu Kaisen
  'gojo', 'nanami', 'toji',
  // Demon Slayer
  'mitsuri', 'shinobu',
  // Death Note
  'l',
  // Fullmetal Alchemist
  'roy', 'riza', 'olivier',
  // Spy x Family
  'yor', 'loid',
  // Chainsaw Man
  'makima',
  // One Punch Man
  'saitama',
  // Bleach
  'yoruichi', 'rangiku',
  // Cowboy Bebop
  'spike', 'faye',
  // Fairy Tail
  'erza',
  // Berserk
  'guts',
  // Monster
  'johan',
  // Akame ga Kill!
  'esdeath',
  // Black Lagoon
  'revy',
  // Ghost in the Shell
  'motoko',
  // Overlord
  'albedo',
  // Steins;Gate
  'kurisu',

  // ---------- Games ----------
  'lara',       // Tomb Raider
  'dante',      // Devil May Cry
  'vergil',     // Devil May Cry
  'kazuya',     // Tekken 8
  'reina',      // Tekken 8
  '2b',         // NieR: Automata
  'majima',     // Like a Dragon (Yakuza)
  'ichiban',    // Like a Dragon (Yakuza)
  'bayonetta',  // Bayonetta
  'terry',      // Fatal Fury / The King of Fighters
  'mai',        // Fatal Fury / The King of Fighters
  'ivy',        // Soulcalibur
]

export function sortCharacters(characters) {
  const rank = (c) => {
    const i = CHARACTER_ORDER.indexOf(c.id)
    return i === -1 ? CHARACTER_ORDER.length : i
  }
  return [...characters].sort((a, b) => rank(a) - rank(b))
}
