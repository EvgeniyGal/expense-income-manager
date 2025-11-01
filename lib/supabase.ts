import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Validate environment variables
if (!supabaseUrl || supabaseUrl.includes('your-project-id')) {
  console.error('⚠️ NEXT_PUBLIC_SUPABASE_URL is not set correctly in .env.local')
  console.error('Please add your Supabase project URL to .env.local')
}

if (!supabaseAnonKey || supabaseAnonKey.includes('your-anon-key')) {
  console.error('⚠️ NEXT_PUBLIC_SUPABASE_ANON_KEY is not set correctly in .env.local')
  console.error('Please add your Supabase anon key to .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Transaction {
  id?: string
  user_id?: string
  type: 'expense' | 'income'
  amount: number
  description: string
  category: string
  date: string
  created_at?: string
}

export interface TransactionSummary {
  total_income: number
  total_expense: number
  balance: number
}
