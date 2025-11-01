# Troubleshooting Guide

## Issue: App Still Shows "your-project-id.supabase.co" Error

If you've updated your `.env.local` file but the app still doesn't work, follow these steps:

### Step 1: Verify Your .env.local File

Your `.env.local` file should look like this (with YOUR actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvdXItcHJvamVjdC1pZCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjQxNzY5MjIyLCJleHAiOjE5NTczNDUyMjJ9.your-actual-key
```

**Important:**
- NO quotes around the values
- NO spaces around the `=` sign
- NO trailing spaces
- Make sure you're using the `anon` key (public key), not the `service_role` key

### Step 2: Restart the Dev Server

**This is critical!** Next.js only reads `.env.local` when it starts. After updating `.env.local`:

1. Stop the current dev server (press `Ctrl+C` in the terminal)
2. Start it again: `npm run dev`
3. Refresh your browser

### Step 3: Verify Supabase Setup

1. **Check your Supabase project is active:**
   - Go to https://supabase.com/dashboard
   - Make sure your project is not paused

2. **Verify you ran the SQL schema:**
   - Go to SQL Editor in Supabase dashboard
   - Run the contents of `supabase/schema.sql`
   - Check that the `transactions` table exists in Table Editor

3. **Verify your credentials:**
   - Go to Settings → API
   - Copy Project URL (should be like `https://xxxxx.supabase.co`)
   - Copy the `anon` public key (not service_role!)

### Step 4: Check Browser Console

Open browser DevTools (F12) and check:
- Look for validation errors about environment variables
- Check the Network tab to see if requests are being made to the correct URL

### Common Issues:

**Issue:** "ERR_NAME_NOT_RESOLVED"
- **Solution:** Your Supabase URL is incorrect or the project doesn't exist

**Issue:** "401 Unauthorized" or "403 Forbidden"
- **Solution:** Your anon key is incorrect or RLS policies are blocking access

**Issue:** "relation 'transactions' does not exist"
- **Solution:** You haven't run the SQL schema in Supabase yet

**Issue:** Environment variables still show placeholder values after restart
- **Solution:** 
  - Check file is named exactly `.env.local` (not `.env.local.txt`)
  - Verify no syntax errors in the file
  - Make sure you're in the project root directory
  - Try deleting `.next` folder and restarting: `rm -rf .next && npm run dev`

### Still Not Working?

1. Check the terminal where `npm run dev` is running - look for any errors
2. Check browser console (F12) for detailed error messages
3. Verify your Supabase project URL in browser: `https://your-project.supabase.co` should be accessible
