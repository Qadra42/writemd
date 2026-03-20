# Quick Start (5 minutes)

## 1. Install
```bash
bun install
```

## 2. Supabase Setup

### Create Project
1. https://supabase.com/dashboard → New Project
2. Name: `notepub`, pick region, wait 2min

### Run Migration
1. Supabase → **SQL Editor** → New Query
2. Copy/paste from `supabase/migrations/20260319_create_notes.sql`
3. Run

### Get Credentials
1. Supabase → **Project Settings** → **API**
2. Copy **Project URL** and **anon public** key

## 3. Configure
```bash
cp .env.example .env
nano .env  # or code .env
```

Paste your values:
```bash
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJ...YOUR_KEY...
PUBLIC_SITE_URL=http://localhost:4321
```

## 4. Verify
```bash
bun run verify
```

## 5. Run
```bash
bun dev
```

## 6. Test

**Web:** http://localhost:4321/new

**API:**
```bash
bun run test:publish
```

**Done!** 🎉

Full docs → [SETUP.md](SETUP.md)
