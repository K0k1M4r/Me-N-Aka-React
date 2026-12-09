import { useEffect, useState } from 'react'
import { starterCharacters } from './data/characters.js'
import { fanCharacters } from './data/fanCharacters.js'
import { SHOW_FAN_CHARACTERS } from './config.js'
import { load, save, connectAccount, disconnectAccount, deleteAccountAndData } from './lib/storage.js'
import { supabase } from './lib/supabase.js'
import Header from './components/Header.jsx'
import AuthScreen from './components/AuthScreen.jsx'
import AgeGate from './components/AgeGate.jsx'
import Home from './components/Home.jsx'
import ChatScreen from './components/ChatScreen.jsx'
import CreateCharacter from './components/CreateCharacter.jsx'
import LegalPage from './components/LegalPage.jsx'

// Older versions saved only a name; turn that into a profile.
function loadProfile() {
  const profile = load('profile', null)
  if (profile) return profile
  const oldName = load('userName', null)
  return oldName ? { name: oldName, pronouns: 'they/them' } : null
}

export default function App() {
  // Login state: undefined = still checking, null = logged out, otherwise the Supabase session.
  const [session, setSession] = useState(undefined)
  // Which account's data has been loaded into this browser (null = not yet).
  const [readyUserId, setReadyUserId] = useState(null)
  // True after clicking the "reset password" link in the email.
  const [recovering, setRecovering] = useState(false)

  const [profile, setProfile] = useState(null)
  const [editingProfile, setEditingProfile] = useState(false)
  const [customCharacters, setCustomCharacters] = useState([])
  // Which screen is showing: 'stories', 'create', or 'chat'
  const [screen, setScreen] = useState('stories')
  const [activeId, setActiveId] = useState(null)
  const [legalOpen, setLegalOpen] = useState(false)

  // Watch for logging in and out.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session ?? null))
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'PASSWORD_RECOVERY') setRecovering(true)
      setSession(next ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // After logging in, load that account's profile, chats and characters.
  const userId = session?.user?.id ?? null
  useEffect(() => {
    if (!userId || readyUserId === userId) return
    let cancelled = false
    connectAccount(userId).then(() => {
      if (cancelled) return
      setProfile(loadProfile())
      setCustomCharacters(load('customCharacters', []))
      setReadyUserId(userId)
    })
    return () => {
      cancelled = true
    }
  }, [userId, readyUserId])

  // Save own characters whenever they change (only once the account is loaded).
  useEffect(() => {
    if (readyUserId) save('customCharacters', customCharacters)
  }, [customCharacters, readyUserId])

  async function handleLogout() {
    await disconnectAccount()
    await supabase.auth.signOut()
    window.location.reload()
  }

  async function handleDelete() {
    await deleteAccountAndData()
    window.location.reload()
  }

  const allCharacters = [
    ...starterCharacters,
    ...(SHOW_FAN_CHARACTERS ? fanCharacters : []),
    // Characters made in older versions are missing some fields; fill them in.
    ...customCharacters.map((c) => ({
      role: c.tagline || 'შენი შექმნილი პერსონაჟი',
      genre: 'შენი პერსონაჟი',
      category: 'custom',
      moods: [],
      storyTitle: `ისტორია: ${c.name}`,
      description: c.personality,
      tags: [],
      custom: true,
      ...c,
    })),
  ]
  const activeCharacter = allCharacters.find((c) => c.id === activeId)

  // The privacy & terms page can be opened from anywhere, even before logging in.
  if (legalOpen) {
    return <LegalPage onClose={() => setLegalOpen(false)} />
  }

  // Still checking the login, or loading the account's data.
  if (session === undefined || (session && readyUserId !== userId && !recovering)) {
    return (
      <main className="gate gate-loading" aria-busy="true">
        <span className="eyebrow-pill">✦ Story Chat</span>
        <p className="gate-lead">იტვირთება…</p>
      </main>
    )
  }

  // Not logged in, or setting a new password after the reset email.
  if (!session || recovering) {
    return (
      <AuthScreen
        recovering={recovering}
        onPasswordChanged={() => setRecovering(false)}
        onOpenLegal={() => setLegalOpen(true)}
      />
    )
  }

  // Ask for the profile (and the 18+ check) if it's missing, being edited,
  // or was saved by an older version that only had a checkbox.
  if (!profile || editingProfile || !profile.adultVerified) {
    return (
      <AgeGate
        initial={profile}
        email={session.user.email}
        onOpenLegal={() => setLegalOpen(true)}
        onLogout={handleLogout}
        onDeleteData={handleDelete}
        onCancel={profile?.adultVerified ? () => setEditingProfile(false) : null}
        onEnter={(next) => {
          save('profile', next)
          setProfile(next)
          setEditingProfile(false)
        }}
      />
    )
  }

  if (screen === 'chat' && activeCharacter) {
    return (
      <ChatScreen
        key={activeCharacter.id}
        character={activeCharacter}
        profile={profile}
        onBack={() => setScreen('stories')}
      />
    )
  }

  function openStory(id) {
    setActiveId(id)
    setScreen('chat')
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Header
        screen={screen}
        profile={profile}
        onNavigate={setScreen}
        onEditProfile={() => setEditingProfile(true)}
      />
      {screen === 'create' ? (
        <CreateCharacter
          onCancel={() => setScreen('stories')}
          onCreate={(character) => {
            setCustomCharacters((list) => [...list, character])
            openStory(character.id)
          }}
        />
      ) : (
        <Home
          onOpenLegal={() => setLegalOpen(true)}
          characters={allCharacters}
          onOpen={openStory}
          onCreate={() => setScreen('create')}
        />
      )}
    </>
  )
}
