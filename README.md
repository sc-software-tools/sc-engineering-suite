# SC Engineering Suite documentation

Public documentation website for the SC Engineering Suite, SC Software's family of apps for Jira and Confluence:
SC Quality and the further apps in development (delivery insight, release readiness and audit evidence).

Published at <https://sc-software-tools.github.io/sc-engineering-suite/>.

This repository contains **documentation only**. It holds no source code for the apps, no customer data and no
credentials. The site sells nothing: there is no checkout, no sign-in, no cookies, no analytics and no third-party
scripts or fonts.

## Layout

| Path | What it is |
| --- | --- |
| `content/` | Page sources: front matter plus a small Markdown subset (see `scripts/build.mjs`) |
| `scripts/build.mjs` | Zero-dependency build. Renders `content/` into HTML at the repository root, writes `sitemap.xml` and `robots.txt`, and fails on em dashes, en dashes or broken internal links |
| `scripts/serve.mjs` | Zero-dependency local preview server |
| `assets/` | Stylesheet and images |
| `index.html`, `*/index.html`, `404.html`, `sitemap.xml`, `robots.txt` | Built output, committed so GitHub Pages can serve the branch as it is |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without Jekyll |

## Build and preview

Requires Node.js 26. There are no packages to install.

```sh
node scripts/build.mjs          # build the site into the repository root
node scripts/build.mjs --check  # fail if the committed output is out of date
node scripts/serve.mjs          # preview at http://127.0.0.1:4541/sc-engineering-suite/
```

Edit pages in `content/`, run the build, and commit both the source and the built files. Never edit the built HTML by
hand; the next build overwrites it.

Links inside `content/` are written from the site root (for example `/sc-quality/user-guide/`). The build turns them
into relative links, so the site works under the `/sc-engineering-suite/` base path and when opened from disk. The
404 page uses the full base path, because GitHub Pages serves it from any address.

## Publishing

GitHub Pages, deploy from a branch: branch `main`, folder `/ (root)`. No workflow is needed. Canonical URLs, Open
Graph tags and the sitemap use `https://sc-software-tools.github.io/sc-engineering-suite/`; change `SITE_URL` and
`BASE_PATH` in `scripts/build.mjs` if the address changes.

## Writing rules

- Plain, direct British English. No em dashes or en dashes (the build refuses them).
- Describe only what is built and tested. Label anything unreleased as in development or planned.
- No prices, release dates, customer counts, certification or compliance claims, or claims of Marketplace
  availability until a listing is live.
- No internal identifiers, site names, personal data or credentials.

## Licence

See [LICENSE](LICENSE). Documentation copyright SC Software, all rights reserved.
