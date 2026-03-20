import type { APIRoute } from 'astro';
import { getNote } from '../../../lib/store';

export const GET: APIRoute = async ({ params }) => {
  const { id } = params;

  if (!id) {
    return new Response('Not found', { status: 404 });
  }

  const note = await getNote(id);

  if (!note) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(note.content_md, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
