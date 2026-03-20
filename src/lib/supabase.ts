import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Client for browser and server
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type for our notes table
export interface Note {
  id: string;
  title: string;
  content_md: string;
  content_html: string;
  excerpt: string;
  frontmatter: Record<string, any>;
  word_count: number;
  source: 'api' | 'web' | 'cli' | 'mcp';
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}
