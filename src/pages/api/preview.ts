import type { APIRoute } from 'astro';
import { markdownToHtml } from '../../lib/markdown';

export const POST: APIRoute = async ({ request }) => {
  try {
    const { markdown } = await request.json();

    if (!markdown) {
      return new Response(JSON.stringify({ error: 'Markdown is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const html = await markdownToHtml(markdown);

    return new Response(JSON.stringify({ html }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Preview error:', error);
    return new Response(JSON.stringify({ error: 'Failed to render preview' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
