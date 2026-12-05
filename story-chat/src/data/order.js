// The order characters appear in on the home page.
// Anime first, then games, then comics. Each series stays together,
// series are sorted by popularity, and so are the characters inside each series.
// A character missing from this list (for example one the user created) goes at the end.
export const CHARACTER_ORDER = [
  // ---------- Anime ----------
  // Naruto
  'naruto', 'sasuke', 'kakashi', 'itachi', 'sakura', 'hinata', 'tsunade',
  // One Piece
  'luffy', 'zoro', 'nami', 'sanji', 'robin', 'ace', 'law', 'shanks', 'hancock',
  // Dragon Ball Z
  'goku', 'vegeta', 'bulma', 'android18',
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
  'kratos',     // God of War
  'geralt',     // The Witcher
  'lara',       // Tomb Raider
  'tifa',       // Final Fantasy VII
  'leon',       // Resident Evil
  'arthur',     // Red Dead Redemption 2
  'dante',      // Devil May Cry
  '2b',         // NieR: Automata
  'bayonetta',  // Bayonetta
  'reina',      // Tekken 8

  // ---------- Comics ----------
  // DC
  'batman', 'wonderwoman', 'harley', 'catwoman',
  // Marvel
  'spiderman', 'banner', 'blackwidow', 'scarletwitch', 'magneto', 'doom',
]

export function sortCharacters(characters) {
  const rank = (c) => {
    const i = CHARACTER_ORDER.indexOf(c.id)
    return i === -1 ? CHARACTER_ORDER.length : i
  }
  return [...characters].sort((a, b) => rank(a) - rank(b))
}
