// Edge Function: send-notification
// Purpose: Dispatch in-app notifications for low stock, quotes, and order handoffs.

import { corsHeaders, handleCorsPreflight } from '../_shared/cors.ts';

Deno.serve(async (req: Request) => {
  const preflight = handleCorsPreflight(req);
  if (preflight) return preflight;

  return new Response(
    JSON.stringify({
      function: 'send-notification',
      status: 'not_implemented',
      message: 'Dispatch in-app notifications for low stock, quotes, and order handoffs.',
    }),
    {
      status: 501,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    },
  );
});
