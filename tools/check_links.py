"""Link checker for the built site (site/). Standard library only.

Checks every href and src in every HTML page:
- internal links: the target file exists and, for #fragments, the id exists in the target page;
- third-party resources: fails if any script, stylesheet, image or font is loaded from another host, except the one
  disclosed in the privacy policy (section 10): Cloudflare Web Analytics' cookieless beacon
  (the privacy policy says the site loads nothing from third parties);
- external links: with --external, each unique URL is requested once (HEAD, then GET) and reported.

Usage: python tools/check_links.py [site] [--external]
"""
import sys, os, re, urllib.request, urllib.parse, urllib.error
from html.parser import HTMLParser

SITE = next((a for a in sys.argv[1:] if not a.startswith('--')), 'site')
EXTERNAL = '--external' in sys.argv

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.links = []; self.ids = set(); self.resources = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        if tag == 'a' and a.get('name'): self.ids.add(a['name'])
        if tag == 'a' and 'href' in a: self.links.append(a['href'])
        if tag in ('img', 'script', 'iframe', 'source') and a.get('src'): self.resources.append(a['src'])
        if tag == 'link' and a.get('href') and a.get('rel') not in ('canonical', 'alternate'): self.resources.append(a['href'])

pages = {}
for root, _, files in os.walk(SITE):
    for f in files:
        if f.endswith('.html'):
            p = os.path.join(root, f); parser = P()
            parser.feed(open(p, encoding='utf8').read()); pages[os.path.normpath(p)] = parser

errors, external = [], {}
BASE = '/'   # the site root on docs.scsoftwarehq.com (site_url in mkdocs.yml); 404.html uses absolute links
def target_file(base, path):
    if path.startswith(BASE): t = os.path.normpath(os.path.join(SITE, urllib.parse.unquote(path[len(BASE):])))
    else: t = os.path.normpath(os.path.join(os.path.dirname(base), urllib.parse.unquote(path)))
    if os.path.isdir(t): t = os.path.join(t, 'index.html')
    return t

for page, parser in pages.items():
    for r in parser.resources:
        if r == 'https://static.cloudflareinsights.com/beacon.min.js': continue   # disclosed analytics beacon
        if re.match(r'^(https?:)?//', r):
            errors.append(f'{page}: third-party resource {r}')
        elif not r.startswith('data:') and not os.path.exists(target_file(page, r.split('#')[0].split('?')[0])):
            errors.append(f'{page}: missing resource {r}')
    for h in parser.links:
        if h.startswith(('mailto:', 'javascript:')): continue
        if re.match(r'^https?://', h): external.setdefault(h.split('#')[0], set()).add(page); continue
        path, _, frag = h.partition('#')
        t = target_file(page, path.split('?')[0]) if path else page
        if not os.path.exists(t): errors.append(f'{page}: broken link {h}'); continue
        if frag and t.endswith('.html'):
            tp = pages.get(os.path.normpath(t))
            if tp and frag not in tp.ids: errors.append(f'{page}: missing anchor {h}')

print(f'{len(pages)} pages, {sum(len(p.links) for p in pages.values())} links, {len(external)} unique external URLs')
if EXTERNAL:
    for url in sorted(external):
        status = None
        for method in ('HEAD', 'GET'):
            try:
                req = urllib.request.Request(url, method=method, headers={'User-Agent': 'docs-link-check'})
                status = urllib.request.urlopen(req, timeout=20).status; break
            except urllib.error.HTTPError as e: status = e.code
            except Exception as e: status = type(e).__name__
        ok = isinstance(status, int) and status < 400
        print(f'  {"ok " if ok else "BAD"} {status} {url}')
        if not ok: errors.append(f'external {url}: {status}')
for e in errors: print('ERROR', e)
print('FAILED' if errors else 'PASSED', f'({len(errors)} problems)')
sys.exit(1 if errors else 0)
