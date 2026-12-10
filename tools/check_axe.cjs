// Accessibility check of the built site with axe (WCAG 2.0, 2.1 and 2.2, levels A and AA), in light and dark colour
// schemes at 1440 and 360 pixels wide. Serves site/ locally; nothing is loaded from the internet.
//
//   NODE_PATH=<a node_modules with playwright and axe-core> node tools/check_axe.cjs site [port]
//
// Exit 1 on any violation. Pages: a representative set (home, support, each app's overview and admin guide, the
// pages with tables and code). Add pages to PAGES when a new kind of page appears.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const root = path.resolve(process.argv[2] || 'site');
const port = Number(process.argv[3] || 4973);
const PAGES = ['', 'support/', 'security/', 'accessibility/', 'sc-quality/', 'sc-quality/admin-guide/data-retention/',
  'sc-quality/admin-guide/usage-and-licence/', 'sc-quality/user-guide/library/', 'sc-quality/automation/ci-cd/',
  'sc-quality/sla/', 'sc-quality/migration/sources/', 'delivery-insight/admin-guide/', 'release-readiness/', 'audit-evidence/admin-guide/'];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };
const PREFIX = '/';

const server = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (!p.startsWith(PREFIX)) { res.writeHead(404); return res.end(); }
  p = path.join(root, p.slice(PREFIX.length));
  if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

(async () => {
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  const browser = await chromium.launch();
  let failures = 0, checks = 0;
  for (const scheme of ['light', 'dark']) {
    for (const width of [1440, 360]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      for (const p of PAGES) {
        await page.goto(`http://127.0.0.1:${port}${PREFIX}${p}`, { waitUntil: 'load' });
        await page.addScriptTag({ content: AXE });
        const r = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations
          .map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, target: v.nodes[0] && v.nodes[0].target.join(' ') })));
        checks++;
        for (const v of r) { failures++; console.log(`${scheme} ${width}px /${p}: ${v.id} (${v.impact}, ${v.nodes} nodes) e.g. ${v.target}`); }
      }
      await ctx.close();
    }
  }
  await browser.close();
  server.close();
  console.log(`${checks} page checks, ${failures} violations`);
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
