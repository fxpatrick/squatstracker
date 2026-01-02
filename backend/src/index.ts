import sql from './db';

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // CORS headers
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, { headers });
    }

    try {
      // GET /api/settings
      if (url.pathname === '/api/settings' && req.method === 'GET') {
        const settings = await sql`SELECT * FROM settings LIMIT 1`;
        return new Response(JSON.stringify(settings[0] || null), { headers });
      }

      // PUT /api/settings
      if (url.pathname === '/api/settings' && req.method === 'PUT') {
        const body = await req.json();
        const { interval_minutes, squat_count, sound_enabled, notification_enabled } = body;

        const updated = await sql`
          UPDATE settings
          SET
            interval_minutes = ${interval_minutes},
            squat_count = ${squat_count},
            sound_enabled = ${sound_enabled},
            notification_enabled = ${notification_enabled},
            updated_at = CURRENT_TIMESTAMP
          WHERE id = 1
          RETURNING *
        `;

        return new Response(JSON.stringify(updated[0]), { headers });
      }

      // GET /api/logs
      if (url.pathname === '/api/logs' && req.method === 'GET') {
        const logs = await sql`
          SELECT * FROM squat_logs
          ORDER BY completed_at DESC
        `;
        return new Response(JSON.stringify(logs), { headers });
      }

      // POST /api/logs
      if (url.pathname === '/api/logs' && req.method === 'POST') {
        const body = await req.json();
        const { squat_count } = body;

        const newLog = await sql`
          INSERT INTO squat_logs (squat_count)
          VALUES (${squat_count})
          RETURNING *
        `;

        return new Response(JSON.stringify(newLog[0]), { headers, status: 201 });
      }

      return new Response('Not Found', { status: 404, headers });
    } catch (error) {
      console.error('Error:', error);
      return new Response(
        JSON.stringify({ error: error instanceof Error ? error.message : 'Internal Server Error' }),
        { status: 500, headers }
      );
    }
  },
});

console.log(`🚀 Server running on http://localhost:${server.port}`);
