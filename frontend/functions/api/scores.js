/**
 * Global leaderboard for the 404 shootout game, backed by Cloudflare KV.
 *
 * Requires a KV namespace bound to the Pages project as `SCORES`
 * (Settings → Bindings → KV namespace). Identical copy at
 * /functions/api/scores.js (repo root) — keep both in sync.
 */

const KEY = 'shootout-v1';
const MAX = 20;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export async function onRequestGet({ env }) {
  if (!env.SCORES) return json({ error: 'leaderboard not configured' }, 500);
  const raw = await env.SCORES.get(KEY);
  return json({ scores: raw ? JSON.parse(raw) : [] });
}

export async function onRequestPost({ request, env }) {
  if (!env.SCORES) return json({ error: 'leaderboard not configured' }, 500);

  let data;
  try {
    data = await request.json();
  } catch (e) {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const goals = Number(data && data.goals);
  if (!Number.isInteger(goals) || goals < 0 || goals > 5) {
    return json({ error: 'nice try.' }, 400);
  }

  let name = String((data && data.name) || 'anon');
  // printable characters only, trimmed, capped
  name = name.replace(/[^\x20-\x7EÀ-ɏ぀-ヿ一-鿿]/g, '').trim().slice(0, 14) || 'anon';

  const raw = await env.SCORES.get(KEY);
  const list = raw ? JSON.parse(raw) : [];
  list.push({ name, goals, t: Date.now() });
  list.sort((a, b) => b.goals - a.goals || (a.t || 0) - (b.t || 0));
  const top = list.slice(0, MAX);
  await env.SCORES.put(KEY, JSON.stringify(top));

  return json({ scores: top });
}
