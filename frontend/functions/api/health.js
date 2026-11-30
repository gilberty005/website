/** Health check. Identical copy at /functions/api/health.js — keep in sync. */
export async function onRequestGet() {
  return new Response(
    JSON.stringify({ status: 'OK', timestamp: new Date().toISOString() }),
    { headers: { 'Content-Type': 'application/json' } }
  );
}
