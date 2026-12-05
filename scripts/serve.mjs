// Local preview server (no dependencies). Serves the built site the way GitHub Pages does,
// under /sc-engineering-suite/, with 404.html for missing paths.
// Usage: node scripts/serve.mjs [port]   (default 4541, bound to 127.0.0.1 only)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = '/sc-engineering-suite/';
const PORT = Number(process.argv[2] || 4541);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon',
};

async function file(p) {
  try {
    const s = await stat(p);
    if (s.isDirectory()) return file(join(p, 'index.html'));
    return { body: await readFile(p), type: TYPES[extname(p)] || 'application/octet-stream' };
  } catch { return null; }
}

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (url === '/' || url === '/sc-engineering-suite') { res.writeHead(302, { location: BASE }); return res.end(); }
  if (!url.startsWith(BASE)) { res.writeHead(404); return res.end('Not under ' + BASE); }
  const rel = normalize(url.slice(BASE.length)).replace(/^(\.\.[/\\])+/, '');
  if (/^(content|scripts|\.git)([/\\]|$)/.test(rel)) { res.writeHead(404); return res.end(); }
  const hit = await file(join(ROOT, rel));
  if (hit) { res.writeHead(200, { 'content-type': hit.type }); return res.end(hit.body); }
  const nf = await file(join(ROOT, '404.html'));
  res.writeHead(404, { 'content-type': TYPES['.html'] });
  res.end(nf ? nf.body : 'Not found');
}).listen(PORT, '127.0.0.1', () => console.log(`Preview: http://127.0.0.1:${PORT}${BASE}`));
