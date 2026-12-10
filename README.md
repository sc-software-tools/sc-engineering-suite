# SC Engineering Suite documentation

Public documentation and support site for SC Software's apps for Jira Cloud: SC Quality, SC DeliveryLens, SC ReleaseReady
and SC AuditBinder.

Published at <https://docs.scsoftwarehq.com/>.

This repository contains **documentation only**. It holds no source code for the apps, no customer data and no
credentials. The site sells nothing: there is no checkout, no sign-in, no cookies, no analytics and no third-party
scripts or fonts (Google Fonts are switched off; search runs in the browser from a local index).

## Layout

| Path | What it is |
| --- | --- |
| `docs/` | Page sources (Markdown) and static files: images, favicon, `robots.txt`, the search-engine verification files |
| `docs/assets/img/<app>/` | Screenshots, all 1440 x 900, taken from the local demo builds with synthetic data |
| `mkdocs.yml` | Site configuration and the navigation |
| `requirements.txt` | Pinned build tools |
| `tools/check_links.py` | Link checker for the built site (standard library only) |
| `hooks/variables.py` | Fills in shared names and commercial details from `extra.vars` in `mkdocs.yml`, and drops TODO notes from the output |
| `snippets/` | Shared blocks included with `--8<--` (the support targets table) |
| `tools/check_vars.py` | Fails if a page writes out a shared value instead of its variable, or if a TODO note or `{{ name }}` reaches the built site; lists open TODO notes |
| `tools/check_axe.cjs` | axe accessibility check of the built site (needs Node with `playwright` and `axe-core`) |
| `.github/workflows/pages.yml` | Builds, checks and publishes to GitHub Pages on a push to `main` |

## Build and preview

Requires Python 3.10 or later.

```sh
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt      # Linux and macOS: .venv/bin/pip
.venv/Scripts/mkdocs serve -a 127.0.0.1:4906       # preview at http://127.0.0.1:4906/
.venv/Scripts/mkdocs build --strict                # build into site/; fails on broken links or anchors
python tools/check_links.py site                   # links, anchors and third-party resources
python tools/check_links.py site --external        # also request every external link once
.venv/Scripts/python tools/check_vars.py site      # shared variables used everywhere, no TODO note published
NODE_PATH=<node_modules with playwright and axe-core> node tools/check_axe.cjs site 4973   # axe, 14 pages x 4
```

## Publishing (GitHub Pages)

Settings, Pages, Source: **GitHub Actions**. `pages.yml` builds with `--strict`, runs the link checker, deploys, then
notifies IndexNow. The built site is not committed. Public URLs are unchanged from the earlier hand-built site
(`/sc-quality/`, `/sc-quality/security/`, `/sc-quality/privacy/`, `/sc-quality/dpa/`, `/sc-quality/support/`,
`/sc-quality/sla/`, `/security/` and so on), so the Marketplace listing links keep working.

GitHub Pages terms: GitHub Pages "is not intended for or allowed to be used as a free web hosting service to run your
online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial
transactions or providing commercial software as a service (SaaS)" ([GitHub Terms for Additional Products and
Features, GitHub Pages](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages)).
This site is product documentation with no transactions, so keep it that way: no prices, checkout or sign-up. Limits:
published site at most 1 GB, soft bandwidth limit 100 GB a month
([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)).

## Licences of the build tools

All free for commercial use; none is shipped in the published site except the theme's own scripts and styles.

| Tool | Licence |
| --- | --- |
| MkDocs 1.6.1 | BSD-2-Clause |
| Material for MkDocs 9.7.7 | MIT |
| pymdown-extensions, mkdocs-material-extensions | MIT |
| Python-Markdown, Babel, Click, MarkupSafe | BSD-3-Clause |
| Pygments | BSD-2-Clause |
| Jinja2 | BSD |
| PyYAML, paginate, backrefs | MIT |

Keep MkDocs on 1.x: the Material team reports that MkDocs 2.0 is unlicensed and incompatible with the theme.

## Writing rules

- Plain, direct British English. No em dashes or en dashes, no "(s)" plurals.
- Describe only what is built and tested. Say plainly when something is not yet available.
- No prices, plan names, release dates, customer counts, certification or compliance claims, or claims of Marketplace
  availability until a listing is live.
- Product names, the company name, the support email, support hours, response targets and the postal address are
  variables in `extra.vars` in `mkdocs.yml`. Pages write `{{ quality }}`, `{{ support_email }}` and so on, never the
  value; `tools/check_vars.py` fails the build otherwise. A rename is one edit there. In front matter,
  quote a value that holds a variable (`title: "{{ quality }} support"`).
- Notes for the next refresh go in the page as `<!-- TODO(topic): ... -->` on a line of their own. They are removed
  from the output and listed by `tools/check_vars.py`.
- No internal identifiers, site names, personal data or credentials. Screenshots use synthetic data only.

## Licence

See [LICENSE](LICENSE). Documentation copyright SC Software, all rights reserved.
