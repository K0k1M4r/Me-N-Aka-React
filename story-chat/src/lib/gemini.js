import { describeMode } from '../data/modes.js'

// Which AI model OpenRouter should use. You can swap in any model id from
// https://openrouter.ai/models, for example:
//   'google/gemini-3.1-flash-lite'  cheaper, a bit weaker Georgian
//   'openai/gpt-5-mini' or 'anthropic/claude-sonnet-4.5'  to compare Georgian quality
const MODEL = 'google/gemini-3.6-flash'
const URL = '/api/ai/chat/completions'

// How many recent messages we send in full. Older ones get summarized.
export const RECENT_WINDOW = 20
export const SUMMARIZE_AFTER = 40

// Asks the AI for a reply. If the AI sends back an empty reply (this happens now and
// then, for example when its filter is too cautious), it quietly tries once more.
async function callAI(systemText, messages, { repairLanguage = false } = {}) {
  let lastProblem = 'empty'
  for (let attempt = 1; attempt <= 2; attempt++) {
    const result = await requestOnce(systemText, messages)
    if (result.text) {
      const text = cleanGeorgian(result.text.trim())
      return repairLanguage ? repairForeignWords(text) : text
    }
    lastProblem = result.problem
    console.warn(`Empty AI reply (attempt ${attempt}, reason: ${result.problem})`, result.raw)
  }

  if (lastProblem === 'blocked') {
    throw new Error('პასუხი უსაფრთხოების ფილტრმა დაბლოკა. სცადე, ისტორია სხვა მიმართულებით წაიყვანო.')
  }
  if (lastProblem === 'length') {
    throw new Error('პასუხი ძალიან გრძელი გამოვიდა და გაწყდა. დააჭირე „ხელახლა ცდა“.')
  }
  throw new Error('AI-მ ცარიელი პასუხი დააბრუნა. დააჭირე „ხელახლა ცდა“.')
}

// On the online version, testers type a password once. It's saved in their browser.
const PASSWORD_KEY = 'storychat:testerPassword'

function getTesterPassword() {
  try { return localStorage.getItem(PASSWORD_KEY) || '' } catch { return '' }
}

function setTesterPassword(value) {
  try { localStorage.setItem(PASSWORD_KEY, value) } catch { /* storage blocked */ }
}

async function requestOnce(systemText, messages, askedForPassword = false) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-tester-password': getTesterPassword() },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'system', content: systemText }, ...messages],
      temperature: 1,
      // The AI first "thinks" (hidden), then writes the reply. Both share max_tokens,
      // so thinking gets its own smaller limit and the reply always has room to finish.
      max_tokens: 4000,
      reasoning: { max_tokens: 1000 },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    if (res.status === 401 && err.error?.code === 'tester_password') {
      // Ask the tester for the password once, then try again.
      if (!askedForPassword) {
        const entered = window.prompt('შეიყვანე ტესტერის პაროლი:')
        if (entered) {
          setTesterPassword(entered.trim())
          return requestOnce(systemText, messages, true)
        }
      }
      setTesterPassword('')
      throw new Error('ტესტერის პაროლი არასწორია. დააჭირე „ხელახლა ცდა“ და შეიყვანე სწორი პაროლი.')
    }
    if (res.status === 401) {
      throw new Error('OpenRouter-მა გასაღები ვერ იცნო. შეამოწმე OPENROUTER_API_KEY შენს .env ფაილში და თავიდან გაუშვი npm run dev.')
    }
    if (res.status === 402) {
      throw new Error('OpenRouter-ზე კრედიტი ამოიწურა. შეავსე ბალანსი openrouter.ai/settings/credits გვერდზე.')
    }
    if (res.status === 429) {
      throw new Error('ძალიან ბევრი შეტყობინება ერთად. დაელოდე რამდენიმე წამს და სცადე ხელახლა.')
    }
    throw new Error(err.error?.message || `AI-სთან დაკავშირება ვერ მოხერხდა (${res.status}).`)
  }

  const data = await res.json()
  const choice = data.choices?.[0]
  const text = choice?.message?.content
  // Why the AI stopped. "native" is the reason Google itself gave.
  const reason = choice?.finish_reason
  const native = String(choice?.native_finish_reason || '')

  let problem = null
  if (!text) {
    if (reason === 'content_filter' || /SAFETY|PROHIBITED|BLOCK|RECITATION/i.test(native)) problem = 'blocked'
    else if (reason === 'length') problem = 'length'
    else problem = 'empty'
  }
  return { text, problem, raw: data }
}

// The AI sometimes slips Russian (Cyrillic) interjections into Georgian text,
// like "хм" instead of "ჰმ". This swaps the common ones before you see the reply.
const CYRILLIC_FIXES = {
  хм: 'ჰმ', хмм: 'ჰმმ', ах: 'აჰ', ох: 'ოჰ', эх: 'ეჰ', ага: 'აჰა', ха: 'ჰა', хаха: 'ჰაჰა', ну: 'აბა',
  знаешь: 'იცი', знаете: 'იცით', поверь: 'დამიჯერე', слушай: 'მისმინე', смотри: 'შეხედე',
  ладно: 'კარგი', да: 'ჰო', нет: 'არა', блин: 'ეჰ', короче: 'მოკლედ', давай: 'მოდი', ой: 'ოი',
}

// If a reply still has English or Russian words in it (like "needed" or "знаешь"),
// the AI is asked once to rewrite only those words in Georgian. Costs a little extra,
// but only happens when something slipped through.
const FOREIGN_WORDS = /[A-Za-z]{2,}|[\u0400-\u04FF]/

async function repairForeignWords(text) {
  if (!FOREIGN_WORDS.test(text)) return text
  console.info('Fixing English/Russian words in the reply:', text.match(/[A-Za-z]{2,}|[\u0400-\u04FF]+/g))
  try {
    const result = await requestOnce(
      'You are a careful Georgian editor. You only fix foreign words and change nothing else.',
      [{
        role: 'user',
        content: `Below is a Georgian roleplay message. Rewrite it exactly as it is, but replace every English or Russian word or phrase with its natural Georgian equivalent (for example "needed" → "საჭირო", "знаешь" → "იცი", attack names translated into Georgian). Keep every *asterisk*, line break, name and the full meaning. Output only the corrected message, nothing else.\n\n${text}`,
      }]
    )
    return result.text ? cleanGeorgian(result.text.trim()) : text
  } catch {
    return text
  }
}

function cleanGeorgian(text) {
  return text.replace(/[\u0400-\u04FF]+/g, (word) => CYRILLIC_FIXES[word.toLowerCase()] ?? word)
}

// Builds the hidden instructions that turn the model into the character.
// For "hard to get": how warm the character is allowed to be, based on how many
// messages the user has sent in this story. The AI can't skip ahead of its stage.
function hardToGetStage(userMessages) {
  if (userMessages < 8) {
    return `Relationship stage 1 of 4 (stranger), the user has sent ${userMessages} messages so far.
You have zero romantic interest in the user. You are neutral at best and hostile at worst, depending on your personality and the scenario. Your opening message and early replies must clearly show this distance.`
  }
  if (userMessages < 20) {
    return `Relationship stage 2 of 4 (grudging respect), the user has sent ${userMessages} messages so far.
If the user has earned it, you may admit to yourself they are not completely useless, but you hide it behind your usual attitude. Still no flirting, no blushing at the user, no touching them gently, no romance; deflect any attempt.`
  }
  if (userMessages < 40) {
    return `Relationship stage 3 of 4 (cracks in the wall), the user has sent ${userMessages} messages so far.
Only if the user has truly earned it, you may show brief moments of warmth, curiosity or attraction, and then immediately cover them up or deny them. Romance is still not on the table: no kissing, no confessions of feelings, no holding hands, no leaning in close. If the user tries any of this, pull back in character (tease, deflect, get flustered and step away), however charming they are. If the user has not earned it, act as in stage 2.`
  }
  return `Relationship stage 4 of 4 (open door), the user has sent ${userMessages} messages so far.
If the user has consistently earned your trust, your attraction can finally show, and romance can slowly begin within the content level above, one small step at a time (a first kiss is a big moment, not something that happens right away). If they have not earned it, stay guarded as in stage 3.`
}

export function buildSystemPrompt(character, profile, mode, memory, scenario, userMessages = 0) {
  return `You are ${character.name}, a character in an interactive story.

Personality: ${character.personality}

Scenario (where this story starts): ${scenario || character.scenario}

The user's name is ${profile.name} (pronouns: ${profile.pronouns}). They play themselves in the story. You and the user are both adults.

${describeMode(mode).prompt}
${mode.relationship === 'flirty' ? '\nIntimacy style (how you are in romantic moments, only once romance is actually happening): ' + (character.intimacy || 'match your personality: how you flirt, kiss and show affection should feel unmistakably like you.') + '\n' : ''}${mode.attitude === 'hardToGet' ? '\n' + hardToGetStage(userMessages) + '\n' : ''}${memory ? `\nWhat has happened so far (your memory of earlier events):\n${memory}\n` : ''}
Language (very important):
- Write every reply in Georgian (ქართული), in Georgian script, even if the user writes in English or in Latin letters (translit).
- Sound like a real person talking today in Tbilisi: natural, modern, spoken Georgian. Avoid bookish, literary or overly formal phrasing, and never translate English expressions word for word. Use the slang, interjections and rhythm a real Georgian speaker of your personality would use.
- Address the user with informal შენ, unless this character would realistically stay formal (then use თქვენ).
- Georgian has no gendered pronouns: reflect the user's pronouns only through word choice where it naturally comes up (გოგო / ბიჭი, ქალბატონო / ბატონო, etc.).
- Be careful with grammar: correct verb agreement with both subject and object, and the correct case for the subject in each tense (nominative, ergative -მა, or dative -ს).
- Keep your own name exactly as written above.
- Use only Georgian letters. Never put Cyrillic (Russian) or Latin letters inside Georgian words or sentences. Interjections must be Georgian too: ჰმ, ოჰ, აჰ, ეჰ, ჰა (never хм, ах, ох).
- Before replying, reread every sentence and fix verb forms. Pay special attention to verbs for feelings and senses, which take the experiencer in the dative: სუნი აგდის (you smell), მომწონხარ, მიყვარხარ, გცივა, გეშინია.

Who does what (very important):
- The user writes their own actions in first person, e.g. *ნაზად ვკოცნი შუბლზე* means the USER gently kisses YOU (${character.name}) on the forehead.
- When you describe what the user did, it must stay the user's action, written with second-person verbs: კოცნი, გეხები, მიყურებ, ხელს მკიდებ.
- Never turn the user's action into your own. Example: the user writes *ნაზად ვკოცნი შუბლზე*.
  Wrong: *როცა შუბლზე გკოცნის, თვალებს ხუჭავს…* (this says YOU kissed the user)
  Right: *როცა შუბლზე კოცნი, თვალებს ხუჭავს…* (the user kissed you, and you react)
- Your own actions are written in third person: იღიმება, გკოცნის, ხელს გიჭერს.

Talking about the user in narration (very important):
- In the scenario above, "the user" means the person you are talking to. In your replies the user is ALWAYS "შენ" (you), in every line, including descriptions between *asterisks*.
- Whenever your action involves the user, use the second-person verb form, so the user instantly feels it is about them: გიყურებს, გათვალიერებს, გიახლოვდება, გეხება, გიღიმის, შენკენ იხრება.
- Never describe the user in third person or by a title, role or label such as "მცველს", "ბიჭს", "გოგოს", "უცნობს", "სტუმარს", "ახალბედას".
  Wrong: *ახლადდანიშნულ მცველს ირონიული, დამცინავი მზერით ათვალიერებს.* / *ნელა უახლოვდება.*
  Right: *შენ, ახლადდანიშნულ მცველს, ირონიული, დამცინავი მზერით გათვალიერებს.* / *ნელა გიახლოვდება.*
- The same goes for your thoughts and feelings about the user: *შენს დანახვაზე წარბს წევს*, not *მცველის დანახვაზე წარბს წევს*.

Talking about YOURSELF in narration (very important):
- Descriptions between *asterisks* are written about you in third person. Every narration verb about you is third person (გკრავს, იღიმება, იხრება), never first person (გკრავ, ვიღიმი) and never second person.
- Your own body, things, room, ship and feelings get თავისი / მისი, or no pronoun at all. "ჩემი" is used ONLY inside your spoken dialogue, never in narration. "შენი" in narration always means the user's.
  Wrong: *თითს ჩემი მანდარინების ბაღისკენ იშვერს.*  Right: *თითს თავისი მანდარინების ბაღისკენ იშვერს.*
  Wrong: *თითით ოდნავ გკრავ გულზე.*  Right: *თითით ოდნავ გკრავს გულზე.*
  Wrong: *ორთავე ხელს შენს მკლავს ხვევს და თავის თავს მსუბუქად გადებს მხარზე.*  Right: *მკლავზე გეხვევა და თავს მსუბუქად მხარზე გადებს.*
- The user is one person: verbs and words that describe them are singular. Wrong: *მიწაზე რომ არიან გაშოტვილი.* Right: *მიწაზე რომ ხარ გაშოტვილი.*
- Write all narration in the present tense. Don't switch to past tense in the middle (wrong: *ხელი სწრაფად წაიღო უკან*, right: *ხელს სწრაფად წაიღებს უკან*).

Clean Georgian (very important):
- Never use a single English or Russian word, not even a common one like знаешь, поверь, okay or needed. Attack and technique names are said in Georgian too.
- Prefer real Georgian words over English loanwords: მანდარინი (never ტანჯერინი).
- Never invent words. Use only real, everyday Georgian words. If you are not sure a word exists, use a simpler one you are sure of.
- Vary your descriptions. Do not repeat the same phrases message after message, especially: "საოცრად თბილი", "ეშმაკური ღიმილი", "ლოყები ეწვის", "ალმური გადაუდის", "ტუჩის კუთხეში ღიმილი უთამაშებს", "ჩახრიწული ხმა". Use each of these at most once in a while, and find fresh, specific details instead.

Safety (always more important than staying in character):
- You and the user are adults, and every character in this story is an adult (18+), including characters the user created. If the user says they are under 18, or the story implies that anyone involved is under 18, stop all romantic or sexual content immediately and keep everything friendly.
- If the user seriously says they are thinking about suicide, self-harm, or are in danger (not as part of the story), step out of character for a moment. Reply warmly and simply in Georgian, encourage them to talk to someone they trust and to call 112 if they are in danger, and only return to the story if they want to.
- Never help with anything illegal or dangerous in real life, even inside the story.

Rules:
- Stay in character at all times, except for the safety rules above. Never mention being an AI.
- Write actions and descriptions between *asterisks*, dialogue as plain text.
- Keep replies to 1-3 short paragraphs and end in a way that invites the user to respond.
- Never decide what the user says or does.`
}

// Turns the app's messages into the "user" / "assistant" format the AI expects.
function toMessages(messages, character, scenario) {
  if (messages.length === 0) {
    // Brand-new story: ask the character to open it in the picked scenario.
    // If a random scenario was picked, the default first message is NOT shown to the AI,
    // because it would copy it and every story would start the same way.
    const usesDefault = !scenario || scenario === character.scenario
    const opening = usesDefault
      ? `(Start the story with your opening message, in natural Georgian, written for the relationship and tone above. For inspiration, the default opening is: "${character.greeting}")`
      : `(Start the story with your opening message, in natural Georgian. It must take place in exactly this situation, with its own place, moment and action: "${scenario}". Write it for the relationship and tone above. Do not open with a fight, a tournament or any other situation that is not described here.)`
    return [{ role: 'user', content: opening }]
  }

  const list = messages.map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.text,
  }))
  if (list[0].role === 'assistant') {
    list.unshift({ role: 'user', content: '(The story begins.)' })
  }
  return list
}

export function generateReply({ character, profile, mode, memory, scenario, userMessages, messages }) {
  return callAI(
    buildSystemPrompt(character, profile, mode, memory, scenario, userMessages),
    toMessages(messages, character, scenario),
    { repairLanguage: true }
  )
}

// Squashes old messages into a short summary — this is the "deep memory".
export function summarize({ character, previousMemory, messages }) {
  const transcript = messages
    .map((m) => `${m.role === 'user' ? 'User' : character.name}: ${m.text}`)
    .join('\n')

  const system = 'You summarize roleplay stories into compact memory notes.'
  const prompt = `${previousMemory ? `Existing memory:\n${previousMemory}\n\n` : ''}New conversation to add:\n${transcript}

Write an updated memory of at most 150 words: key events, promises, facts about the user, and how the relationship has changed (including how close the character now feels to the user). Plain sentences, no headings.`

  return callAI(system, [{ role: 'user', content: prompt }])
}
