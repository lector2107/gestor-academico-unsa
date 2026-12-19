/**
 * Cloudflare Worker para sincronizar Gestor Académico UNSA 2026-B con GitHub.
 *
 * Variables de entorno (Secrets / Variables en Cloudflare Workers):
 *   - GITHUB_TOKEN : Fine-grained PAT con permiso "Contents: Read and write" en tu repo
 *   - GITHUB_REPO  : "tuusuario/tu-repositorio"
 *   - GITHUB_BRANCH: "main" (opcional, por defecto "main")
 */
export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json; charset=utf-8'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const repo = env.GITHUB_REPO;
    const branch = env.GITHUB_BRANCH || 'main';
    const token = env.GITHUB_TOKEN;

    if (!repo || !token) {
      return new Response(JSON.stringify({ error: 'Falta configurar GITHUB_REPO o GITHUB_TOKEN' }), {
        status: 500,
        headers: corsHeaders
      });
    }

    const ghHeaders = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${token}`,
      'User-Agent': 'unsa-gestor-sync-worker',
      'Content-Type': 'application/json'
    };

    const sanitizeId = (raw) => String(raw || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');

    if (request.method === 'GET') {
      const url = new URL(request.url);
      const userId = sanitizeId(url.searchParams.get('id'));
      if (userId.length < 6) {
        return new Response(JSON.stringify({ error: 'ID inválido' }), { status: 400, headers: corsHeaders });
      }
      const apiUrl = `https://api.github.com/repos/${repo}/contents/data/users/${userId}.json?ref=${encodeURIComponent(branch)}`;
      const res = await fetch(apiUrl, { headers: ghHeaders });
      if (res.status === 404) {
        return new Response(JSON.stringify({ data: null }), { status: 404, headers: corsHeaders });
      }
      if (!res.ok) {
        return new Response(JSON.stringify({ error: `GitHub ${res.status}` }), { status: res.status, headers: corsHeaders });
      }
      const ghFile = await res.json();
      const bin = atob(String(ghFile.content || '').replace(/\s/g, ''));
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      return new Response(JSON.stringify({ sha: ghFile.sha, data }), { status: 200, headers: corsHeaders });
    }

    if (request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return new Response(JSON.stringify({ error: 'JSON inválido' }), { status: 400, headers: corsHeaders });
      }

      const userId = sanitizeId(body.id);
      if (userId.length < 6 || !body.data || !Array.isArray(body.data.courses)) {
        return new Response(JSON.stringify({ error: 'Payload inválido' }), { status: 400, headers: corsHeaders });
      }

      const apiBase = `https://api.github.com/repos/${repo}/contents/data/users/${userId}.json`;
      const jsonStr = JSON.stringify(body.data, null, 2);
      const bytes = new TextEncoder().encode(jsonStr);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      const contentB64 = btoa(bin);

      const getLatestSha = async () => {
        const r = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers: ghHeaders });
        if (!r.ok) return undefined;
        const j = await r.json();
        return j.sha;
      };

      const putFile = async (sha) => {
        const payload = {
          message: `Sync notas usuario ${userId.slice(0, 8)}`,
          content: contentB64,
          branch
        };
        if (sha) payload.sha = sha;
        return fetch(apiBase, { method: 'PUT', headers: ghHeaders, body: JSON.stringify(payload) });
      };

      let sha = body.sha || (await getLatestSha());
      let res = await putFile(sha);
      if (res.status === 409) {
        sha = await getLatestSha();
        res = await putFile(sha);
      }

      if (!res.ok) {
        const errTxt = await res.text();
        return new Response(JSON.stringify({ error: `GitHub ${res.status}`, detail: errTxt }), {
          status: res.status,
          headers: corsHeaders
        });
      }

      const saved = await res.json();
      return new Response(JSON.stringify({ ok: true, sha: saved.content?.sha }), {
        status: 200,
        headers: corsHeaders
      });
    }

    return new Response(JSON.stringify({ error: 'Método no permitido' }), { status: 405, headers: corsHeaders });
  }
};
