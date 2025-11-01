# Expense & Income Manager

A modern web application to manage your expenses and incomes, built with Next.js, TypeScript, and Supabase.

## Features

- ✅ **Authentication** - Secure user sign up and login with Supabase Auth
- ✅ Add and track expenses and incomes
- ✅ Edit transactions in a modal window
- ✅ Categorize transactions (Food, Transport, Salary, etc.)
- ✅ View transaction history with filtering
- ✅ Real-time summary dashboard (Total Income, Total Expense, Balance)
- ✅ Modern, responsive UI with dark mode support
- ✅ Bilingual support (English & Ukrainian)
- ✅ Delete transactions
- ✅ User-specific data isolation with Row Level Security
- ✅ Supabase for data storage

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to your project settings and copy your:
   - Project URL
   - Anon/public key
3. Enable Authentication:
   - Go to Authentication → Providers in your Supabase dashboard
   - Enable "Email" provider (it's usually enabled by default)
   - Configure email templates if needed
4. Run the SQL schema in your Supabase SQL Editor:
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase/schema.sql`
   - Execute the SQL
   - **Note:** If you already have a transactions table, use `supabase/migration_auth.sql` instead

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── (auth)/
│   │   ├── login/           # Login page
│   │   └── signup/          # Sign up page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page (protected)
│   └── not-found.tsx        # 404 page
├── components/
│   ├── TransactionForm.tsx  # Form to add/edit transactions
│   ├── TransactionList.tsx  # List of all transactions
│   ├── SummaryCard.tsx      # Summary card component
│   ├── EditTransactionModal.tsx  # Modal for editing
│   ├── UserProfile.tsx      # User profile dropdown
│   └── LanguageSwitcher.tsx # Language selector
├── lib/
│   ├── supabase.ts          # Supabase client configuration
│   ├── auth.tsx             # Authentication context
│   └── i18n.tsx             # Internationalization
├── supabase/
│   ├── schema.sql           # Database schema
│   └── migration_auth.sql   # Migration for existing tables
└── package.json
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Supabase** - Backend and database
- **date-fns** - Date formatting

## Customization

You can customize:
- Categories in `components/TransactionForm.tsx`
- Colors and styling in `tailwind.config.js`
- Database schema in `supabase/schema.sql`
- Summary calculations in `app/page.tsx`

## Authentication

The application now includes:
- User registration and login
- Email/password authentication via Supabase
- Secure user-specific data with Row Level Security (RLS)
- Automatic route protection - unauthenticated users are redirected to login
- User profile dropdown with logout functionality

## Security

- **Row Level Security (RLS)** is enabled on the transactions table
- Users can only view, create, update, and delete their own transactions
- Authentication is required to access the main application
- All data is isolated per user using Supabase's built-in security features

## License

MIT
