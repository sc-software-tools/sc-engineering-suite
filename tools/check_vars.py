"""Checks that pages use the shared variables (extra.vars in mkdocs.yml) instead of writing the values out.

    python tools/check_vars.py              # sources: pages, snippets and mkdocs.yml
    python tools/check_vars.py site         # also the built site: no unreplaced {{ name }}, no TODO notes

Fails (exit 1) when:
  - a page, snippet or mkdocs.yml (outside extra.vars) contains a variable's value written out, for example
    "SC Quality" instead of {{ quality }}; a rename would miss it;
  - a page uses a {{ name }} that is not defined;
  - the built site still contains a {{ name }} token or a TODO note (TODO notes must stay in the sources only).
Lists the open TODO notes, and warns while a value is still a placeholder (CONTACT_EMAIL). Standard library only.
"""
from __future__ import annotations

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOKEN = re.compile(r"(?<!\$)\{\{\s*([a-z][a-z0-9_]*)\s*\}\}")
TODO = re.compile(r"<!--\s*(TODO\b.*?)-->", re.DOTALL)
PLACEHOLDER = re.compile(r"^[A-Z][A-Z0-9_]+$")


def load_vars(text: str) -> tuple[dict[str, str], str]:
    """Reads extra.vars (simple `key: value` lines) and returns mkdocs.yml without that block."""
    lines = text.split("\n")
    out, values, inside, indent = [], {}, False, 0
    for line in lines:
        if re.match(r"^\s*vars:\s*$", line):
            inside, indent = True, len(line) - len(line.lstrip())
            out.append(line)
            continue
        if inside:
            stripped = line.strip()
            if stripped and not stripped.startswith("#") and len(line) - len(line.lstrip()) <= indent:
                inside = False
            else:
                m = re.match(r"^\s+([a-z][a-z0-9_]*):\s*(.*?)\s*$", line)
                if m:
                    values[m.group(1)] = m.group(2).strip("\"'")
                continue
        out.append(line)
    return values, "\n".join(out)


def main() -> int:
    values, config_rest = load_vars((ROOT / "mkdocs.yml").read_text(encoding="utf8"))
    if not values:
        print("extra.vars not found in mkdocs.yml")
        return 1
    problems: list[str] = []
    todos: list[str] = []
    sources = [(p.relative_to(ROOT).as_posix(), p.read_text(encoding="utf8")) for d in ("docs", "snippets") for p in sorted((ROOT / d).rglob("*.md"))]
    sources.append(("mkdocs.yml (outside extra.vars)", config_rest))
    for name, text in sources:
        for i, line in enumerate(text.split("\n"), 1):
            for key, value in values.items():
                if len(value) >= 5 and value in line:
                    problems.append(f"{name}:{i}: writes out {value!r}; use {{{{ {key} }}}}")
            for m in TOKEN.finditer(line):
                if m.group(1) not in values:
                    problems.append(f"{name}:{i}: unknown variable {{{{ {m.group(1)} }}}}")
        todos += [f"{name}: {' '.join(m.group(1).split())}" for m in TODO.finditer(text)]

    if len(sys.argv) > 1:
        site = (ROOT / sys.argv[1]).resolve()
        for page in sorted(site.rglob("*.html")):
            html = page.read_text(encoding="utf8", errors="replace")
            rel = page.relative_to(site).as_posix()
            for m in TOKEN.finditer(html):
                problems.append(f"{rel}: unreplaced {{{{ {m.group(1)} }}}}")
            if re.search(r"<!--\s*TODO", html):
                problems.append(f"{rel}: a TODO note reached the built page")
        for key, value in values.items():
            if PLACEHOLDER.match(value):
                hits = sum(1 for p in site.rglob("*.html") if value in p.read_text(encoding="utf8", errors="replace"))
                if hits:
                    print(f"warning: {key} is still the placeholder {value} ({hits} pages); set it in mkdocs.yml before publishing")

    for t in todos:
        print(f"todo: {t}")
    for p in problems:
        print(p)
    print(f"{len(values)} variables, {len(sources)} sources, {len(todos)} TODO notes, {len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
