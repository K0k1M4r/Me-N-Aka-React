import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../config.js'

// One connection to Supabase for the whole app (login + saved data).
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
