import { nanoid } from 'nanoid';
import { markdownToHtml, generateExcerpt, countWords } from './markdown';
import { supabase, type Note } from './supabase';
import matter from 'gray-matter';

export type { Note };

interface CreateNoteOptions {
  slug?: string;
  source?: 'api' | 'web' | 'cli' | 'mcp';
  expires_in?: string; // "1h", "1d", "7d", "30d", "never"
}

export async function createNote(
  markdown: string,
  options: CreateNoteOptions = {}
): Promise<Note> {
  // Parse frontmatter
  const { data: frontmatter, content } = matter(markdown);

  // Generate HTML
  const content_html = await markdownToHtml(content);

  // Calculate expiration
  const expires_at = calculateExpiration(options.expires_in);

  // Create note object
  const note = {
    id: options.slug || nanoid(10),
    title: frontmatter.title || extractTitle(content) || 'Untitled',
    content_md: markdown,
    content_html,
    excerpt: frontmatter.description || generateExcerpt(content),
    frontmatter,
    word_count: countWords(content),
    source: options.source || 'web',
    expires_at,
  };

  // Insert into Supabase
  const { data, error } = await supabase
    .from('notes')
    .insert(note)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create note: ${error.message}`);
  }

  return data;
}

export async function updateNote(
  id: string,
  markdown: string
): Promise<Note> {
  // Parse frontmatter
  const { data: frontmatter, content } = matter(markdown);

  // Generate HTML
  const content_html = await markdownToHtml(content);

  // Update note
  const { data, error } = await supabase
    .from('notes')
    .update({
      title: frontmatter.title || extractTitle(content) || 'Untitled',
      content_md: markdown,
      content_html,
      excerpt: frontmatter.description || generateExcerpt(content),
      frontmatter,
      word_count: countWords(content),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update note: ${error.message}`);
  }

  return data;
}

export async function getNote(id: string): Promise<Note | null> {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // Not found
      return null;
    }
    throw new Error(`Failed to get note: ${error.message}`);
  }

  // Check if expired
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return null;
  }

  return data;
}

export async function getAllNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to get notes: ${error.message}`);
  }

  return data || [];
}

export async function deleteNote(id: string): Promise<void> {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete note: ${error.message}`);
  }
}

// Extract title from first heading or first line
function extractTitle(markdown: string): string {
  const headingMatch = markdown.match(/^#\s+(.+)$/m);
  if (headingMatch) {
    return headingMatch[1].trim();
  }

  const firstLine = markdown.split('\n')[0].trim();
  return firstLine.slice(0, 100);
}

// Calculate expiration timestamp
function calculateExpiration(expires_in?: string): string | null {
  if (!expires_in || expires_in === 'never') {
    return null;
  }

  const now = new Date();
  const match = expires_in.match(/^(\d+)([hdm])$/);

  if (!match) {
    return null;
  }

  const [, amount, unit] = match;
  const ms = {
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  }[unit] || 0;

  const expirationDate = new Date(now.getTime() + parseInt(amount) * ms);
  return expirationDate.toISOString();
}
