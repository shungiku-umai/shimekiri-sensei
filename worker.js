export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/counts' && request.method === 'GET') {
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS bookmarks (exam_id TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0)').run();
      const { results } = await env.DB.prepare('SELECT exam_id, count FROM bookmarks WHERE count > 0').all();
      const counts = {};
      for (const r of results) counts[r.exam_id] = r.count;
      return Response.json(counts, { headers: { 'Cache-Control': 'public, max-age=60' } });
    }
    if (url.pathname === '/api/bookmark' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return new Response('bad request', { status: 400 }); }
      const id = String(body.id || '');
      const delta = body.delta === 1 ? 1 : body.delta === -1 ? -1 : 0;
      if (!/^[a-z0-9-]+$/.test(id) || delta === 0) return new Response('bad request', { status: 400 });
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS bookmarks (exam_id TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0)').run();
      await env.DB.prepare(
        'INSERT INTO bookmarks (exam_id, count) VALUES (?1, MAX(?2, 0)) ON CONFLICT(exam_id) DO UPDATE SET count = MAX(count + ?2, 0)'
      ).bind(id, delta).run();
      const row = await env.DB.prepare('SELECT count FROM bookmarks WHERE exam_id = ?1').bind(id).first();
      return Response.json({ id, count: row ? row.count : 0 });
    }
    return env.ASSETS.fetch(request);
  }
};
