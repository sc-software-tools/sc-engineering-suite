"""Shared names and commercial details for every page (MkDocs hook, no extra dependency).

The values live in one place, `extra.vars` in mkdocs.yml. Pages, page titles and descriptions, the navigation, the
site name, description and copyright write `{{ name }}`; a rename is one edit there. An unknown `{{ name }}` fails
the build. `${{ ... }}` (GitHub Actions syntax in code samples) is left alone.

Lines holding only an HTML comment that starts with `TODO` are notes for the next refresh: they are removed before
rendering, so they never reach the published site. `tools/check_vars.py` lists them.
"""
from __future__ import annotations

import os
import re

from mkdocs.exceptions import PluginError

TOKEN = re.compile(r"(?<!\$)\{\{\s*([a-z][a-z0-9_]*)\s*\}\}")
TODO_LINE = re.compile(r"^[ \t]*<!--\s*TODO\b.*?-->[ \t]*\n?", re.MULTILINE | re.DOTALL)

_values: dict[str, str] = {}


def _sub(text: str, where: str) -> str:
    def one(m: re.Match[str]) -> str:
        key = m.group(1)
        if key not in _values:
            raise PluginError(f"{where}: unknown variable {{{{ {key} }}}}; add it to extra.vars in mkdocs.yml")
        return _values[key]
    return TOKEN.sub(one, text)


def _nav(items, where="nav"):
    out = []
    for item in items or []:
        if isinstance(item, dict):
            out.append({_sub(k, where) if isinstance(k, str) else k: _nav(v, where) if isinstance(v, list) else (_sub(v, where) if isinstance(v, str) and "{{" in v else v) for k, v in item.items()})
        elif isinstance(item, str):
            out.append(item)
        else:
            out.append(item)
    return out


def on_config(config, **kwargs):
    raw = (config.extra or {}).get("vars") or {}
    if not isinstance(raw, dict) or not raw:
        raise PluginError("extra.vars is missing from mkdocs.yml")
    _values.clear()
    _values.update({str(k): str(v) for k, v in raw.items()})
    # The postal address is never written in this repository: the publishing workflow passes it from a repository secret.
    if os.environ.get("BUSINESS_ADDRESS", "").strip():
        _values["business_address"] = os.environ["BUSINESS_ADDRESS"].strip()
    for key in ("site_name", "site_description", "site_author", "copyright"):
        if isinstance(config.get(key), str):
            config[key] = _sub(config[key], key)
    config["nav"] = _nav(config.get("nav"))
    return config


def on_page_markdown(markdown, page, config, files, **kwargs):
    where = page.file.src_uri
    for key, value in list(page.meta.items()):
        if isinstance(value, str):
            page.meta[key] = _sub(value, f"{where} front matter")
    return _sub(TODO_LINE.sub("", markdown), where)


def on_page_content(html, page, config, files, **kwargs):
    # Second pass: shared blocks included with --8<-- (pymdownx.snippets) are inserted after on_page_markdown.
    return _sub(html, f"{page.file.src_uri} (included snippet)")
