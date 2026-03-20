import type { Note } from './supabase';

/**
 * Check if a note contains Mermaid diagrams
 * Either via frontmatter flag or by detecting ```mermaid code blocks
 */
export function hasMermaid(note: Note): boolean {
  // Check frontmatter
  if (note.frontmatter?.mermaid === true) {
    return true;
  }

  // Check for mermaid code blocks in markdown
  const mermaidPattern = /```mermaid/i;
  return mermaidPattern.test(note.content_md);
}

/**
 * Extract Open Graph image from note
 * Priority: frontmatter.og_image > first image in markdown > null
 */
export function getOgImage(note: Note): string | null {
  // Check frontmatter
  if (note.frontmatter?.og_image) {
    return note.frontmatter.og_image;
  }

  // Extract first image from markdown
  const imagePattern = /!\[.*?\]\((https?:\/\/[^\)]+)\)/;
  const match = note.content_md.match(imagePattern);

  return match ? match[1] : null;
}

/**
 * Get language for HTML lang attribute
 */
export function getLanguage(note: Note): string {
  return note.frontmatter?.lang || 'en';
}
