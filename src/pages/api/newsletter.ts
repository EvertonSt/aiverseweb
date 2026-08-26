import type { APIRoute } from 'astro';

const BUTTONDOWN: string | undefined = import.meta.env.PUBLIC_BUTTONDOWN_API_KEY;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() ?? '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ ok: false }), { status: 400 });
    }

    if (BUTTONDOWN) {
      const res = await fetch('https://api.buttondown.com/v1/subscribers', {
        method: 'POST',
        headers: {
          authorization: `Token ${BUTTONDOWN}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ email, notes: 'aiverseweb-site' }),
      });
      if (!res.ok && res.status !== 409) {
        return new Response(JSON.stringify({ ok: false }), { status: 502 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    return new Response(JSON.stringify({ ok: true, stub: true }), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400 });
  }
};
