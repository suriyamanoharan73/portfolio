/**
 * Local dev server for Vercel serverless functions.
 * Run with:  npx tsx local-dev-server.ts
 * Then keep it running alongside:  npm run dev
 */
import http from 'node:http';
import { URL } from 'node:url';
import fs from 'node:fs';

// ── Load .env ────────────────────────────────────────────────────
const envPath = new URL('.env', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const idx = line.indexOf('=');
    if (idx < 0 || line.trim().startsWith('#')) continue;
    const k = line.slice(0, idx).trim();
    const v = line.slice(idx + 1).trim();
    if (k) process.env[k] = v;
  }
  console.log('[env] loaded .env');
} else {
  console.warn('[env] .env not found — GITHUB_TOKEN may be missing');
}

// ── Import handlers ──────────────────────────────────────────────
const { default: profileHandler }       = await import('./api/github/profile.ts');
const { default: contributionsHandler } = await import('./api/github/contributions.ts');
const { default: repositoriesHandler }  = await import('./api/github/repositories.ts');
const { default: activityHandler }      = await import('./api/github/activity.ts');

type AnyHandler = (req: { query: Record<string, string> }, res: MockRes) => Promise<void>;

const ROUTES: Record<string, AnyHandler> = {
  '/api/github/profile':       profileHandler as AnyHandler,
  '/api/github/contributions': contributionsHandler as AnyHandler,
  '/api/github/repositories':  repositoriesHandler as AnyHandler,
  '/api/github/activity':      activityHandler as AnyHandler,
};

// ── Mock response object ─────────────────────────────────────────
class MockRes {
  private code = 200;
  private hdrs: Record<string, string> = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  constructor(private raw: http.ServerResponse) {}

  status(code: number): this { this.code = code; return this; }
  setHeader(k: string, v: string): this { this.hdrs[k] = v; return this; }

  json(data: unknown): this {
    if (!this.raw.headersSent) {
      this.raw.writeHead(this.code, this.hdrs);
      this.raw.end(JSON.stringify(data));
    }
    return this;
  }
}

// ── HTTP server ──────────────────────────────────────────────────
const PORT = 3001;

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const handler = ROUTES[url.pathname];

  if (!handler) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  const query: Record<string, string> = {};
  url.searchParams.forEach((v, k) => { query[k] = v; });

  const start = Date.now();
  try {
    await handler({ query }, new MockRes(res));
    console.log(`[${req.method}] ${url.pathname} → ${Date.now() - start}ms`);
  } catch (err) {
    console.error(`[error] ${url.pathname}`, err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal server error' }));
    }
  }
});

server.listen(PORT, () => {
  console.log(`\n GitHub API dev server → http://localhost:${PORT}`);
  console.log('  Routes:');
  Object.keys(ROUTES).forEach(r => console.log(`    GET ${r}`));
  console.log('\n  Keep this running and start: npm run dev\n');
});
