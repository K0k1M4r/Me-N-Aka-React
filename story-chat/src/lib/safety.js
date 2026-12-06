// Simple safety checks that run in the browser.
// They catch the obvious cases; the AI also has its own safety rules (see gemini.js).

// Words that suggest someone may be thinking about suicide or self-harm.
// When one of these appears in the user's message, the chat shows a help card.
const CRISIS_PATTERNS = [
  /თავის\s*მოკვლ/i, /თვითმკვლელ/i, /მოვიკლავ\s*თავს/i, /თავს\s*მოვიკლავ/i, /სიცოცხლე\s*აღარ\s*მინდა/i,
  /აღარ\s*მინდა\s*ცხოვრება/i, /თავს\s*ვიზიანებ/i, /მინდა\s*მოვკვდე/i,
  /\bsuicid/i, /\bkill\s*myself\b/i, /\bwant\s*to\s*die\b/i, /\bself[-\s]?harm/i, /\bend\s*my\s*life\b/i,
  /самоубийств/i, /покончить\s*с\s*собой/i, /хочу\s*умереть/i,
]

export function needsCrisisHelp(text) {
  return CRISIS_PATTERNS.some((p) => p.test(text))
}

// Signs that a user-created character is described as a minor.
// Every character must be an adult (18+).
const MINOR_PATTERNS = [
  /(^|[^\d])([1-9]|1[0-7])\s*(-?\s*)?(წლის|წლისაა|years?\s*old|y\.?\s*o\.?\b|лет|года)/i,
  /არასრულწლოვან/i, /მოზარდ/i, /თინეიჯერ/i, /მოსწავლე/i, /სკოლელ/i,
  /\bteen(ager)?s?\b/i, /\b(thirteen|fourteen|fifteen|sixteen|seventeen)\b/i,
  /\b(high|middle|elementary)\s*school/i, /\bschool\s*(girl|boy)s?\b/i,
  /\bunderage\b/i, /\bminor\b/i, /\bloli/i, /\bshota/i, /\bkids?\b/i,
  /школьни/i, /несовершеннолет/i, /подрост/i,
]

export function describesMinor(text) {
  return MINOR_PATTERNS.some((p) => p.test(text))
}
