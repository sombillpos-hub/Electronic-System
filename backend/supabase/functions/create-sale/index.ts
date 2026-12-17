// Edge Function: create-sale
// Purpose: Atomic retail/wholesale sale creation, stock reservation, and IMEI assignment.

import { corsHeaders, handleCorsPreflight } from '../_shared/cors.ts';

Deno.serve(async (req: Request) => {
  const preflight = handleCorsPreflight(req);
  if (preflight) return preflight;

  return new Response(
    JSON.stringify({
      function: 'create-sale',
      status: 'not_implemented',
      message: 'Atomic retail/wholesale sale creation, stock reservation, and IMEI assignment.',
    }),
    {
      status: 501,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    },
  );
});
