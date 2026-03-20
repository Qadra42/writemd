# WriteMD

**Markdown in, URL out.**

The publishing layer for humans and agents. One API endpoint. Open source.

🌐 **[writemd.dev](https://writemd.dev)**

---

**⚡ Super Quick:** See [QUICKSTART.md](QUICKSTART.md) (5 minutes)
**📖 Detailed:** See [SETUP.md](SETUP.md) (step-by-step with troubleshooting)

---

## Quick Start

### 1. Install dependencies

```bash
bun install
```

### 2. Set up Supabase

**Option A: Use Supabase Cloud (recommended for quick start)**

1. Go to https://supabase.com/dashboard
2. Create a new project (name it `notepub`)
3. Wait 2-3 minutes for setup
4. Go to **SQL Editor** → **New Query**
5. Copy and paste the contents of `supabase/migrations/20260319_create_notes.sql`
6. Click **Run**

**Option B: Use Supabase locally**

```bash
bunx supabase start
bunx supabase db push
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your Supabase credentials:

```bash
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
PUBLIC_SITE_URL=http://localhost:4321
```

**Where to find these values:**
- Go to **Project Settings** → **API**
- Copy **Project URL** → `PUBLIC_SUPABASE_URL`
- Copy **anon public** key → `PUBLIC_SUPABASE_ANON_KEY`

### 4. Run the dev server

```bash
bun dev
```

Visit http://localhost:4321

---

## Usage

### Web Editor

Go to http://localhost:4321/new and start writing Markdown. Click **Publish** to get a URL.

### API

**Publish with curl:**

```bash
curl -X POST http://localhost:4321/api/publish \
  -H "Content-Type: text/markdown" \
  -d "# Hello World

This is my first note!"
```

**Response:**

```json
{
  "id": "abc123xyz0",
  "url": "http://localhost:4321/s/abc123xyz0",
  "raw_url": "http://localhost:4321/s/abc123xyz0/raw",
  "title": "Hello World",
  "word_count": 5,
  "expires_at": null,
  "created_at": "2026-03-19T10:30:00Z",
  "updated_at": "2026-03-19T10:30:00Z"
}
```

**With JSON body (more options):**

```bash
curl -X POST http://localhost:4321/api/publish \
  -H "Content-Type: application/json" \
  -d '{
    "content": "# My Note\n\nWith more control!",
    "slug": "my-custom-slug",
    "expires_in": "7d",
    "source": "cli"
  }'
```

---

## Features

- ✅ **Markdown rendering** with GitHub Flavored Markdown
- ✅ **Mermaid diagrams** (auto-detected and rendered)
- ✅ **Syntax highlighting** for code blocks
- ✅ **Custom slugs** for note URLs
- ✅ **Expiration dates** (1h, 1d, 7d, 30d, or never)
- ✅ **Frontmatter support** (title, description, tags, etc)
- ✅ **Raw markdown endpoint** (`/s/{id}/raw`)
- ✅ **Anonymous publishing** (no auth required)

---

## Frontmatter

Add YAML frontmatter to customize your notes:

```yaml
---
title: "Custom Title"
description: "Meta description for SEO"
tags: ["markdown", "publishing"]
author: "Your Name"
og_image: "https://example.com/image.png"
lang: "en"
mermaid: true
---

# Your content here
```

---

## Mermaid Diagrams

Just use a mermaid code block and it will be rendered automatically:

````markdown
```mermaid
graph TD
    A[Start] --> B[Write Markdown]
    B --> C[Publish]
    C --> D[Get URL]
```
````

---

## Architecture

```
Frontend: Astro 5 (SSR mode)
Backend: Astro API routes (serverless)
Database: Supabase (Postgres)
Hosting: Vercel
```

All business logic lives in `/src/lib` for easy separation if needed.

---

## Tech Stack

- **Bun** - Runtime and package manager
- **Astro 5** - SSR framework
- **React 19** - Interactive islands
- **Tailwind CSS** - Styling
- **Supabase** - Database (Postgres)
- **CodeMirror 6** - Markdown editor
- **unified/remark/rehype** - Markdown pipeline
- **Mermaid.js** - Diagram rendering
- **Vercel** - Hosting

---

## Coming Soon

- 🔐 **Authentication** (GitHub OAuth)
- 🔑 **API keys** for agents
- 📊 **Dashboard** (manage notes, view stats)
- 🤖 **MCP Server** (for Claude Desktop, Cursor, etc)
- 💻 **CLI tool** (`npx notepub publish note.md`)
- ⚡ **GitHub Action** (publish from CI/CD)
- 🎨 **Image uploads** (Supabase Storage)

---

## License

MIT
