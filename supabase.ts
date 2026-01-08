
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://eadfzehmkusepnvkozln.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhZGZ6ZWhta3VzZXBudmtvemxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc4MzQ2MTgsImV4cCI6MjA4MzQxMDYxOH0.4Ab0WkZYNinDMJrrbHWMYxXgfdI_b5HLsL67ECyHFpM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
