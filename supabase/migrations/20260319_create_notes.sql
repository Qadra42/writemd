-- Create notes table for published markdown
create table public.notes (
  id text primary key,                   -- nanoid, 10 chars
  title text not null default 'Untitled',
  content_md text not null,
  content_html text not null,
  excerpt text,
  frontmatter jsonb default '{}'::jsonb,
  word_count integer default 0,
  source text default 'api' check (source in ('api', 'web', 'cli', 'mcp')),
  expires_at timestamptz,                -- null = permanent
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,

  constraint content_size check (octet_length(content_md) <= 102400)  -- 100KB
);

-- Create indexes
create index idx_notes_created_at on public.notes(created_at desc);
create index idx_notes_expires on public.notes(expires_at) where expires_at is not null;

-- Enable RLS
alter table public.notes enable row level security;

-- For now: all notes are publicly readable (no auth yet)
create policy "Notes are publicly readable"
  on public.notes for select
  using (true);

-- Anyone can insert notes (anonymous publishing for now)
create policy "Anyone can create notes"
  on public.notes for insert
  with check (true);

-- Anyone can update their own notes (by ID for now, will add auth later)
create policy "Anyone can update notes"
  on public.notes for update
  using (true);

-- Anyone can delete notes (will restrict with auth later)
create policy "Anyone can delete notes"
  on public.notes for delete
  using (true);
