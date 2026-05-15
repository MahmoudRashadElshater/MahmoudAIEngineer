# Mahmoud Elshater — AI Engineer Portfolio

A production-ready personal portfolio website for an AI Engineer, built with Next.js, Supabase, and a dynamic admin panel.

## Tech Stack

- **Frontend:** Next.js (App Router)
- **Database & Auth:** Supabase (Postgres + Auth)
- **Video Hosting:** YouTube (embedded)
- **Styling:** Tailwind CSS v4 (dark theme, emerald/cyan accent)

## Features

- Dynamic project pages (fetched from Supabase)
- Admin panel with full CRUD (create, edit, delete projects)
- Category filtering
- GitHub + YouTube video integration
- Responsive design with scroll animations
- SEO-optimized metadata

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd mahmoudai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a `.env.local` file in the project root with your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these values in your [Supabase Dashboard](https://supabase.com/dashboard) → Project Settings → API.

### 4. Set up the database

Run the migration SQL in your Supabase SQL Editor:

1. Go to your Supabase Dashboard → SQL Editor
2. Paste the contents of `supabase/migration.sql`
3. Click "Run"

This creates the `categories` and `projects` tables with Row Level Security policies.

### 5. Create an admin user

In your Supabase Dashboard → Authentication → Users, create a new user with email/password. This user will be able to log in to the admin panel at `/admin/login`.

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy on Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add the environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

## Project Structure

```
src/
├── app/
│   ├── admin/          # Admin panel (login + dashboard)
│   ├── projects/       # Dynamic project detail pages
│   ├── layout.js       # Root layout with metadata
│   ├── page.js         # Home page
│   └── globals.css     # Design system (colors, animations)
├── components/         # Reusable UI components
├── lib/supabase/       # Supabase client configuration
supabase/
└── migration.sql       # Database schema
```

## License

Private project. All rights reserved.