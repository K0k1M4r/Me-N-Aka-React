# Story Chat

An interactive AI story app: pick a character, chat, and shape the story.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and paste your Gemini key from https://aistudio.google.com/apikey
3. `npm run dev` and open the link it prints

## Where things live
- `src/data/characters.js` — the starter characters
- `src/lib/gemini.js` — talks to Gemini, builds the character prompt, summarizes old messages (memory)
- `src/lib/storage.js` — saves chats and custom characters in localStorage
- `src/components/` — the screens: AgeGate, CharacterList, CreateCharacter, ChatScreen

## Note on the API key
The key is added by Vite's dev-server proxy (`vite.config.js`), so it never reaches the browser.
That proxy only exists during `npm run dev`. To deploy, you'll need a small server function
(e.g. on Vercel or Netlify) that does the same job.

## Putting it online for testers (Vercel)
1. Upload the project to a **private** GitHub repository. `.env` is never uploaded.
2. On vercel.com, sign in with GitHub, click **Add New → Project** and import the repository.
3. Under **Environment Variables** add:
   - `OPENROUTER_API_KEY` — an OpenRouter key (best: a separate one with its own credit limit)
   - `TESTER_PASSWORD` — the password you give your testers
4. Click **Deploy**. Every time you push to GitHub, Vercel updates the site by itself.

`api/ai/chat/completions.js` is the small server part: it adds the key, checks the password,
and only allows the models listed in it.
