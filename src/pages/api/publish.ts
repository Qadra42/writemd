import type { APIRoute } from 'astro';
import { createNote, updateNote } from '../../lib/store';

export const POST: APIRoute = async ({ request }) => {
  try {
    const contentType = request.headers.get('content-type');

    let markdown: string;
    let slug: string | undefined;
    let expires_in: string | undefined;
    let source: 'api' | 'web' | 'cli' | 'mcp' = 'api';

    // Handle both text/markdown and application/json
    if (contentType?.includes('text/markdown')) {
      markdown = await request.text();
    } else {
      const body = await request.json();
      markdown = body.content;
      slug = body.slug;
      expires_in = body.expires_in;
      source = body.source || 'api';
    }

    if (!markdown || !markdown.trim()) {
      return new Response(
        JSON.stringify({ error: 'Markdown content is required' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Check size limit (100KB)
    const sizeInBytes = new TextEncoder().encode(markdown).length;
    if (sizeInBytes > 102400) {
      return new Response(
        JSON.stringify({ error: 'Markdown content is too large (max 100KB)' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // If slug provided, try to update existing note
    let note;
    let isUpdate = false;

    if (slug) {
      try {
        note = await updateNote(slug, markdown);
        isUpdate = true;
      } catch (error) {
        // Note doesn't exist, create new one with this slug
        note = await createNote(markdown, { slug, source, expires_in });
      }
    } else {
      // No slug, create new note
      note = await createNote(markdown, { source, expires_in });
    }

    const baseUrl = import.meta.env.PUBLIC_SITE_URL || 'http://localhost:4321';

    return new Response(
      JSON.stringify({
        id: note.id,
        url: `${baseUrl}/s/${note.id}`,
        raw_url: `${baseUrl}/s/${note.id}/raw`,
        title: note.title,
        word_count: note.word_count,
        expires_at: note.expires_at,
        created_at: note.created_at,
        updated_at: note.updated_at,
      }),
      {
        status: isUpdate ? 200 : 201,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Publish error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to publish note',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
