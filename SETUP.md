# Setup Guide - NotePub

Follow these steps to get NotePub running locally.

---

## Step 1: Clone and Install

```bash
cd notepub
bun install
```

✅ Check: You should see dependencies installing

---

## Step 2: Create Supabase Project

### Go to Supabase Dashboard

1. Open https://supabase.com/dashboard
2. Click **"New Project"**
3. Fill in:
   - **Name**: `notepub` (or whatever you want)
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Select closest to you (e.g., East US)
4. Click **"Create new project"**
5. Wait 2-3 minutes ⏳

✅ Check: You should see "Project is ready" or similar

---

## Step 3: Run Database Migration

### In Supabase Dashboard:

1. Click **"SQL Editor"** in the left sidebar
2. Click **"+ New Query"**
3. Open `supabase/migrations/20260319_create_notes.sql` in your editor
4. Copy ALL the SQL content
5. Paste it into the Supabase SQL Editor
6. Click **"Run"** (or press Cmd/Ctrl + Enter)

✅ Check: You should see "Success. No rows returned" at the bottom

### Verify the table was created:

1. Click **"Table Editor"** in left sidebar
2. You should see a table called **"notes"**
3. Click on it to see the columns: `id`, `title`, `content_md`, etc.

✅ Check: Table exists with all columns

---

## Step 4: Get Your Credentials

### In Supabase Dashboard:

1. Click ⚙️ **"Project Settings"** (bottom left)
2. Click **"API"** in the sidebar
3. You'll see two important values:

**Copy these:**
- **Project URL** (looks like: `https://abcdefghijk.supabase.co`)
- **anon public** key (looks like: `eyJhbG...` very long string)

---

## Step 5: Configure Environment Variables

### In your terminal:

```bash
# Copy the example file
cp .env.example .env

# Open it in your editor
code .env
# or
nano .env
```

### Fill in your values:

```bash
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbG...YOUR_LONG_KEY_HERE...
PUBLIC_SITE_URL=http://localhost:4321
```

**Replace:**
- `YOUR_PROJECT.supabase.co` with your actual Project URL
- `eyJhbG...` with your actual anon public key

✅ Check: `.env` file exists and has real values (not placeholders)

---

## Step 6: Start the Server

```bash
bun dev
```

✅ Check: You should see:
```
astro  v6.0.6 ready in XXXms
┃ Local    http://localhost:4321/
```

---

## Step 7: Test It!

### Test 1: Open the Landing Page

Open http://localhost:4321 in your browser

✅ Check: You see the NotePub landing page with the curl example

### Test 2: Try the Web Editor

1. Go to http://localhost:4321/new
2. Type some markdown:
   ```markdown
   # My First Note

   Hello from **NotePub**!
   ```
3. Click **"Publish"**

✅ Check: You get redirected to `/s/XXXXXXXXXX` with your rendered note

### Test 3: Test the API with curl

```bash
curl -X POST http://localhost:4321/api/publish \
  -H "Content-Type: text/markdown" \
  -d "# API Test

This was published via API!"
```

✅ Check: You get JSON response with a URL

### Test 4: Test Mermaid Diagrams

In the editor (http://localhost:4321/new), paste:

````markdown
# Mermaid Test

```mermaid
graph LR
    A[Write Markdown] --> B[Publish]
    B --> C[Get URL]
    C --> D[Share]
```
````

Click Publish

✅ Check: The diagram renders as an actual flowchart (not code)

---

## Troubleshooting

### Error: "Missing Supabase environment variables"

- Make sure `.env` file exists
- Make sure values don't have quotes or extra spaces
- Restart the dev server after editing `.env`

### Error: "Failed to create note: ..."

- Check that the migration ran successfully in Supabase
- Go to Supabase → Table Editor → verify "notes" table exists
- Check that your API key is correct

### Preview not updating in editor

- Check browser console for errors
- Make sure `/api/preview` endpoint is working
- Try refreshing the page

### Mermaid not rendering

- Check browser console for errors
- Make sure the note page finished loading
- Mermaid loads client-side, might take a second

---

## Next Steps

Once everything works:

1. ✅ Try publishing different markdown (code blocks, lists, tables)
2. ✅ Test frontmatter (add `---` YAML at the top)
3. ✅ Try the `/s/{id}/raw` endpoint to get raw markdown
4. ✅ Experiment with the API (custom slugs, expiration)

---

## Success! 🎉

If all tests passed, your NotePub instance is fully working!

You can now:
- Publish notes via the web editor
- Use the API from any tool (curl, scripts, agents)
- Share published note URLs

**Next:** Consider adding authentication + API keys (Phase 2)
