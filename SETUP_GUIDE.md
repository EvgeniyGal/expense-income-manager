# Quick Setup Guide

## ✅ Step 1: Dependencies Installed
Dependencies have been installed successfully!

## 📋 Step 2: Set Up Supabase

### 2.1 Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details and create the project

### 2.2 Run the Database Schema
1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste it into the SQL Editor
5. Click **Run** (or press Ctrl+Enter)

This will create:
- `transactions` table
- Indexes for better performance
- Row Level Security policies

### 2.3 Get Your Supabase Credentials
1. In Supabase dashboard, go to **Settings** (gear icon) → **API**
2. Copy the following:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys" → "anon" → "public")

### 2.4 Configure Environment Variables
1. Open `.env.local` file in the root directory
2. Replace the placeholder values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=paste-your-project-url-here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=paste-your-anon-key-here
   ```

## 🚀 Step 3: Start the Development Server

Once you've configured `.env.local` with your Supabase credentials, run:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## ✨ You're Done!

The application is now ready to use. You can:
- Add expenses and incomes
- View all transactions
- See your balance summary
- Delete transactions

## 🐛 Troubleshooting

**Issue: "Error loading transactions"**
- Check that your `.env.local` file has the correct Supabase credentials
- Verify the SQL schema was executed successfully in Supabase
- Check the browser console for detailed error messages

**Issue: Can't add transactions**
- Verify RLS policies are set up correctly
- Check that the `transactions` table exists in your Supabase database
