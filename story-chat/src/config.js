// Flip to false to hide every fan (licensed) character at once,
// e.g. before deploying publicly or if you get a takedown request.
// Note: the app currently has no original characters, so with false
// only the user's own custom characters would be left.
export const SHOW_FAN_CHARACTERS = true

// Shown on the privacy and terms page, for questions and removal requests.
// Put your own email address here before launching.
export const CONTACT_EMAIL = 'your-email@example.com'

// Supabase (accounts and saved chats). These two are public on purpose:
// the publishable key only lets each user reach their own data (Row Level Security).
// Never put the secret key here.
export const SUPABASE_URL = 'https://jusdvjvhapoagjphehsb.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_UNw4w-DyjKOYIbA93olG3Q_U-TNqZzi'
