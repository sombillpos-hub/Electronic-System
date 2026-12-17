// Shared Edge Function security headers and JSON payload size guard.

import { corsHeaders } from './cors.ts';

export const securityResponseHeaders = {
  ...corsHeaders,
  'Content-Type': 'application/json',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

export async function parseSafeJson<T>(req: Request, maxBytes = 256 * 1024): Promise<T> {
  const raw = await req.text();
  if (raw.length > maxBytes) {
    throw new Response(JSON.stringify({ error: 'Payload too large' }), {
      status: 413,
      headers: securityResponseHeaders,
    });
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Response(JSON.stringify({ error: 'Malformed JSON body' }), {
      status: 400,
      headers: securityResponseHeaders,
    });
  }
}
