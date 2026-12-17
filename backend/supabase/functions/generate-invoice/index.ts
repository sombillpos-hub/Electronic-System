// Edge Function: generate-invoice
// Purpose: Render and store PDF invoices and thermal receipts in Supabase Storage.

import { corsHeaders, handleCorsPreflight } from '../_shared/cors.ts';

Deno.serve(async (req: Request) => {
  const preflight = handleCorsPreflight(req);
  if (preflight) return preflight;

  return new Response(
    JSON.stringify({
      function: 'generate-invoice',
      status: 'not_implemented',
      message: 'Render and store PDF invoices and thermal receipts in Supabase Storage.',
    }),
    {
      status: 501,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    },
  );
});
