import { supabase } from './supabase.js'

// Everything is saved in this browser first (fast, works offline),
// and, when the user is logged in, also copied to their account in Supabase,
// so the same chats show up on every device.
const PREFIX = 'storychat:'
const OWNER_KEY = PREFIX + 'owner' // which account the data in this browser belongs to

// Only these items go to the account. Small browser-only things
// (tester password, last picked scenario) stay local.
function isSynced(key) {
  return key === 'profile' || key === 'customCharacters' || key.startsWith('chat:')
}

let cloudUserId = null
const pending = new Map()
let timer = null

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage full or blocked — the app keeps working, it just won't remember here.
  }
  if (cloudUserId && isSynced(key)) {
    pending.set(key, value)
    clearTimeout(timer)
    timer = setTimeout(flushCloud, 1200) // wait a moment so fast typing sends one update
  }
}

// Sends waiting changes to the account.
export async function flushCloud() {
  clearTimeout(timer)
  if (!cloudUserId || pending.size === 0) return
  const rows = [...pending].map(([key, value]) => ({
    user_id: cloudUserId,
    key,
    value,
    updated_at: new Date().toISOString(),
  }))
  pending.clear()
  const { error } = await supabase.from('user_data').upsert(rows)
  if (error) console.warn('Could not save to the account:', error.message)
}

// Try to send the last changes when the tab is closed or hidden.
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushCloud)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloud()
  })
}

function localSyncedKeys() {
  return Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .map((k) => k.slice(PREFIX.length))
    .filter(isSynced)
}

function clearLocalSynced() {
  try {
    localSyncedKeys().forEach((k) => localStorage.removeItem(PREFIX + k))
  } catch {
    // Storage blocked.
  }
}

// Runs right after logging in: brings the account's data into this browser.
// Data saved here before accounts existed is moved into the account once.
// If someone else's data is in this browser, it is removed first.
export async function connectAccount(userId) {
  const owner = localStorage.getItem(OWNER_KEY)
  if (owner && owner !== userId) clearLocalSynced()

  const { data, error } = await supabase.from('user_data').select('key, value')
  if (error) {
    console.warn('Could not load the account data:', error.message)
  } else {
    const inCloud = new Set()
    for (const row of data) {
      inCloud.add(row.key)
      try {
        localStorage.setItem(PREFIX + row.key, JSON.stringify(row.value))
      } catch {
        // Storage full — the account still has it.
      }
    }
    cloudUserId = userId
    // First login on this browser: upload what was saved here before.
    if (!owner) {
      for (const key of localSyncedKeys()) {
        if (!inCloud.has(key)) pending.set(key, load(key, null))
      }
      await flushCloud()
    }
  }
  cloudUserId = userId
  try {
    localStorage.setItem(OWNER_KEY, userId)
  } catch {
    // Storage blocked.
  }
}

// Logging out: send the last changes, then remove the account's data from this browser.
export async function disconnectAccount() {
  await flushCloud()
  cloudUserId = null
  clearLocalSynced()
  try {
    localStorage.removeItem(OWNER_KEY)
  } catch {
    // Storage blocked.
  }
}

// Deletes everything this site has saved in this browser.
export function clearAll() {
  pending.clear()
  cloudUserId = null
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key))
  } catch {
    // Storage blocked — nothing to delete.
  }
}

// Deletes the account and all its data, everywhere.
// The server part (api/delete-account.js) removes the account itself.
// If that isn't available (for example on your own computer), at least all saved data is deleted.
export async function deleteAccountAndData() {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  let accountDeleted = false
  if (token) {
    try {
      const res = await fetch('/api/delete-account', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      accountDeleted = res.ok
    } catch {
      // Server part not available.
    }
    if (!accountDeleted) {
      await supabase.from('user_data').delete().eq('user_id', data.session.user.id)
    }
  }
  clearAll()
  await supabase.auth.signOut({ scope: 'local' })
}
