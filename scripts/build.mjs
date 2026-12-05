// Zero-dependency static site builder for the SC Engineering Suite documentation.
// Reads content/**/*.md (front matter + a small Markdown subset), wraps each page in the
// shared layout and writes the HTML to the repository root so GitHub Pages can serve the
// main branch directly. Usage: node scripts/build.mjs [--check]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content');
const SITE_URL = 'https://sc-software-tools.github.io/sc-engineering-suite/';
const BASE_PATH = '/sc-engineering-suite/';
const SITE_NAME = 'SC Engineering Suite';
const CHECK = process.argv.includes('--check');

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : name.endsWith('.md') ? [p] : [];
  });
}

function parseFrontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error('Missing front matter');
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m[2] };
}

// ---------- Markdown subset ----------
function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${esc(c)}</code>`); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => {
    const ext = /^https?:/.test(href);
    return `<a href="${href}"${ext ? ' rel="noopener"' : ''}>${t}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return s;
}

function markdown(src, headings) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isBlockStart = (l) => /^(#{1,4} |```|- |\d+\. |\||<|:::)/.test(l) || l.trim() === '';
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') { i++; continue; }
    // fenced code
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push(`<pre tabindex="0"${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    // callout ::: kind Title
    if (line.startsWith(':::')) {
      const [, kind = 'note', ...rest] = line.slice(3).trim().match(/^(\S+)\s*(.*)$/) || [];
      const title = rest.join(' ');
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(':::')) buf.push(lines[i++]);
      i++;
      out.push(`<div class="callout callout-${kind}">${title ? `<p class="callout-title">${inline(title)}</p>` : ''}${markdown(buf.join('\n'), null)}</div>`);
      continue;
    }
    // raw HTML block
    if (line.startsWith('<')) {
      const buf = [];
      while (i < lines.length && lines[i].trim() !== '') buf.push(lines[i++]);
      out.push(buf.join('\n'));
      continue;
    }
    // heading
    const h = line.match(/^(#{1,4}) (.*)$/);
    if (h) {
      const level = h[1].length;
      const html = inline(h[2]);
      const id = slug(h[2]);
      if (headings && level === 2) headings.push({ id, html });
      out.push(level === 1 ? `<h1>${html}</h1>` : `<h${level} id="${id}">${html}</h${level}>`);
      i++;
      continue;
    }
    // table
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push('<div class="table-wrap" tabindex="0" role="region" aria-label="Table: ' + esc(head.join(', ').replace(/[*`]/g, '')) + '"><table><thead><tr>' +
        head.map((c) => `<th scope="col">${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        body.map((r) => '<tr>' + r.map((c, j) => j === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }
    // lists
    const ul = /^- /, ol = /^\d+\. /;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line);
      const re = ordered ? ol : ul;
      const items = [];
      while (i < lines.length && (re.test(lines[i]) || (/^ {2,}\S/.test(lines[i]) && items.length))) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>` + items.map((t) => `<li>${inline(t)}</li>`).join('') + `</${tag}>`);
      continue;
    }
    // paragraph
    const buf = [];
    while (i < lines.length && !isBlockStart(lines[i])) buf.push(lines[i++]);
    if (!buf.length) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

// ---------- navigation ----------
const PRIMARY_NAV = [
  ['/', 'Products'],
  ['/sc-quality/', 'SC Quality'],
  ['/roadmap/', 'Roadmap'],
  ['/security/', 'Security'],
  ['/accessibility/', 'Accessibility'],
];
const SECTIONS = {
  'sc-quality': {
    title: 'SC Quality',
    pages: [
      ['/sc-quality/', 'Overview'],
      ['/sc-quality/user-guide/', 'User guide'],
      ['/sc-quality/admin-guide/', 'Administrator guide'],
      ['/sc-quality/installation/', 'Installation'],
      ['/sc-quality/security/', 'Security and data'],
      ['/sc-quality/privacy/', 'Privacy policy'],
      ['/sc-quality/dpa/', 'Data processing agreement'],
      ['/sc-quality/changelog/', 'Changelog'],
      ['/sc-quality/support/', 'Support'],
      ['/sc-quality/sla/', 'Support policy'],
    ],
  },
};

function relPrefix(urlPath) {
  const depth = urlPath.split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
}

// Rewrite root-relative links ("/x/") to relative ones, or to the base path for the 404 page.
function rewriteLinks(html, urlPath, absoluteBase) {
  const prefix = absoluteBase ? BASE_PATH : relPrefix(urlPath);
  return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, rest) => {
    const [path, hash] = rest.split('#');
    let target = prefix + path;
    if (!absoluteBase && target.endsWith('/')) target += 'index.html';
    return `${attr}="${target}${hash !== undefined ? '#' + hash : ''}"`;
  });
}

function layout({ meta, content, headings, urlPath }) {
  const is404 = urlPath === '/404.html';
  const canonical = is404 ? null : SITE_URL + urlPath.replace(/^\//, '');
  const title = meta.title === SITE_NAME ? SITE_NAME : `${meta.title} | ${SITE_NAME}`;
  const section = meta.section && SECTIONS[meta.section];
  const ogImage = SITE_URL + (meta.ogimage || 'assets/img/og-default.png');
  const primary = PRIMARY_NAV.map(([href, label]) => {
    const active = href === '/' ? urlPath === '/' : urlPath.startsWith(href);
    return `<li><a href="${href}"${active ? (href === urlPath ? ' aria-current="page"' : ' aria-current="true"') : ''}>${label}</a></li>`;
  }).join('');
  const sideNav = section
    ? `<nav class="side-nav" aria-label="${esc(section.title)} documentation"><p class="side-nav-title">${esc(section.title)}</p><ul>${section.pages
        .map(([href, label]) => `<li><a href="${href}"${href === urlPath ? ' aria-current="page"' : ''}>${label}</a></li>`)
        .join('')}</ul></nav>`
    : '';
  const toc = meta.toc === 'true' && headings.length > 2
    ? `<nav class="toc" aria-labelledby="toc-title"><p id="toc-title" class="toc-title">On this page</p><ol>${headings.map((h) => `<li><a href="#${h.id}">${h.html}</a></li>`).join('')}</ol></nav>`
    : '';
  const status = meta.status ? `<p class="page-status"><span class="badge badge-dev">${esc(meta.status)}</span></p>` : '';
  const updated = meta.updated ? `<p class="page-updated">Last updated ${esc(meta.updated)}</p>` : '';
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta.description)}">
${canonical ? `<link rel="canonical" href="${canonical}">` : '<meta name="robots" content="noindex">'}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#0b1f3a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
<meta property="og:image" content="${ogImage}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
<div class="wrap header-inner">
<a class="brand" href="/"><img src="/favicon.svg" alt="" width="32" height="32"><span><span class="brand-name">SC Engineering Suite</span><span class="brand-by">by SC Software</span></span></a>
<nav class="primary-nav" aria-label="Main"><ul>${primary}</ul></nav>
</div>
</header>
<div class="wrap page${section ? ' has-side' : ''}${toc ? ' has-toc' : ''}">
${sideNav}
<main id="main" tabindex="-1">
<article class="prose${meta.wide === 'true' ? ' prose-wide' : ''}">
${status}
${content}
${updated}
</article>
</main>
${toc}
</div>
<footer class="site-footer">
<div class="wrap footer-inner">
<p>&copy; 2026 SC Software. Documentation only: this site sells nothing and runs no code from other parties.</p>
<nav aria-label="Footer"><ul>
<li><a href="/security/">Security</a></li>
<li><a href="/accessibility/">Accessibility</a></li>
<li><a href="/sc-quality/privacy/">SC Quality privacy policy</a></li>
<li><a href="/roadmap/">Roadmap</a></li>
<li><a href="https://sc-software-tools.github.io/sc-utility-suite-dist/">SC Software apps</a></li>
<li><a href="https://sc-software-tools.github.io/sc-games/">SC Games</a></li>
</ul></nav>
<p class="footer-note">SC Software is an independent developer and is not affiliated with or endorsed by Atlassian. Atlassian, Jira and Confluence are trademarks of Atlassian. This site sets no cookies and uses no analytics.</p>
</div>
</footer>
</body>
</html>
`;
  return rewriteLinks(html, urlPath, is404);
}

// ---------- build ----------
function urlFor(file) {
  const rel = relative(CONTENT, file).split(sep).join('/').replace(/\.md$/, '');
  if (rel === 'index') return '/';
  if (rel === '404') return '/404.html';
  return '/' + rel.replace(/\/index$/, '') + '/';
}
function outFile(urlPath) {
  if (urlPath === '/404.html') return join(ROOT, '404.html');
  return join(ROOT, ...urlPath.split('/').filter(Boolean), 'index.html');
}

const pages = walk(CONTENT).map((file) => {
  const { meta, body } = parseFrontMatter(readFileSync(file, 'utf8'));
  for (const k of ['title', 'description']) if (!meta[k]) throw new Error(`${file}: missing ${k}`);
  const headings = [];
  const content = markdown(body, headings);
  const urlPath = urlFor(file);
  return { file, meta, urlPath, html: layout({ meta, content, headings, urlPath }) };
});

const outputs = new Map();
for (const p of pages) outputs.set(outFile(p.urlPath), p.html);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => p.urlPath !== '/404.html').sort((a, b) => a.urlPath.localeCompare(b.urlPath))
  .map((p) => `  <url><loc>${SITE_URL}${p.urlPath.replace(/^\//, '')}</loc></url>`).join('\n')}
</urlset>
`;
outputs.set(join(ROOT, 'sitemap.xml'), sitemap);
outputs.set(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);

// ---------- lint ----------
const problems = [];
for (const [file, html] of outputs) {
  const text = html.replace(/<[^>]+>/g, ' ');
  if (/—/.test(html)) problems.push(`${file}: contains an em dash`);
  if (/–/.test(text)) problems.push(`${file}: contains an en dash`);
  // every relative link must resolve to a built file or an asset on disk
  if (file.endsWith('.html') && !file.endsWith('404.html')) {
    for (const [, attr, target] of html.matchAll(/(href|src)="([^"#]+)(#[^"]*)?"/g)) {
      if (/^(https?:|mailto:)/.test(target)) continue;
      const resolved = join(dirname(file), target);
      if (!outputs.has(resolved) && !existsSync(resolved)) problems.push(`${relative(ROOT, file)}: broken ${attr} ${target}`);
    }
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

// Links that leave this site (including the sister SC sites) open in a new tab, so readers never lose their place.
const SELF = 'https://sc-software-tools.github.io/sc-engineering-suite';
function externalTabs(html) {
  return html.replace(/<a ([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (all, before, href, after) => {
    if (href.startsWith(SELF) || /\btarget=/.test(before + after)) return all;
    const attrs = (before + after).replace(/\s*rel="[^"]*"/, '');
    return `<a ${attrs.trim() ? attrs.trim() + ' ' : ''}href="${href}" target="_blank" rel="noopener noreferrer">`;
  });
}
for (const [file, html] of outputs) if (file.endsWith('.html')) outputs.set(file, externalTabs(html));

let stale = 0;
for (const [file, html] of outputs) {
  const current = existsSync(file) ? readFileSync(file, 'utf8') : null;
  if (current === html) continue;
  if (CHECK) { console.error(`out of date: ${relative(ROOT, file)}`); stale++; continue; }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
if (CHECK && stale) { console.error('Run: node scripts/build.mjs'); process.exit(1); }
console.log(`${CHECK ? 'Checked' : 'Built'} ${pages.length} pages, sitemap.xml and robots.txt. No em dashes, no broken links.`);
