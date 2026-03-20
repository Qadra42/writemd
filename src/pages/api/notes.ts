import type { APIRoute } from 'astro';
import { createNote } from '../../lib/store';

export const POST: APIRoute = async ({ request }) => {
  try {
    const { markdown } = await request.json();

    if (!markdown || !markdown.trim()) {
      return new Response(JSON.stringify({ error: 'Markdown content is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Check size limit (100KB)
    const sizeInBytes = new TextEncoder().encode(markdown).length;
    if (sizeInBytes > 102400) {
      return new Response(JSON.stringify({ error: 'Markdown content is too large (max 100KB)' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const note = await createNote(markdown);

    return new Response(JSON.stringify({ note }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Create note error:', error);
    return new Response(JSON.stringify({ error: 'Failed to create note' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
