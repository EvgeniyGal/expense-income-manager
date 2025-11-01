-- Migration script to add authentication support to existing transactions table
-- Run this if you already have a transactions table without user_id

-- Add user_id column if it doesn't exist
ALTER TABLE transactions 
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- For existing data, you may want to assign it to a specific user or delete it
-- Option 1: Assign all existing transactions to a specific user (replace USER_ID_HERE with actual user ID)
-- UPDATE transactions SET user_id = 'USER_ID_HERE' WHERE user_id IS NULL;

-- Option 2: Delete all existing transactions (uncomment if you want to start fresh)
-- DELETE FROM transactions WHERE user_id IS NULL;

-- Make user_id required (only do this after handling existing data)
-- ALTER TABLE transactions ALTER COLUMN user_id SET NOT NULL;

-- Create index on user_id for faster queries
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);

-- Drop old policy if it exists
DROP POLICY IF EXISTS "Allow all operations" ON transactions;

-- Create user-specific RLS policies
CREATE POLICY "Users can view own transactions" ON transactions
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" ON transactions
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions" ON transactions
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions" ON transactions
  FOR DELETE
  USING (auth.uid() = user_id);
