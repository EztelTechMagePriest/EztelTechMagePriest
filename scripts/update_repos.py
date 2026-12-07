"""Refresh the repo table in README.md between the REPOS markers.

Usage:
    python scripts/update_repos.py             # fetch + rewrite README.md if changed
    python scripts/update_repos.py --selftest  # offline checks, no network

Stdlib only. Uses GITHUB_TOKEN from the environment when present (higher rate limit).
"""
import html
import json
import os
import pathlib
import re
import sys
import urllib.parse
import urllib.request

USER = "EztelTechMagePriest"
README = pathlib.Path(__file__).resolve().parent.parent / "README.md"
START, END = "<!-- REPOS:START -->", "<!-- REPOS:END -->"
MAX_DESC = 90
# Characters that carry meaning in GitHub-flavoured Markdown tables/inline syntax.
MD_SPECIAL = re.compile(r"([\\`*_{}\[\]()#+\-.!|~>])")


def fetch_repos(user: str) -> list[dict]:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "profile-readme-updater"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    repos, page = [], 1
    while True:
        url = (f"https://api.github.com/users/{urllib.parse.quote(user)}/repos"
               f"?type=owner&per_page=100&page={page}")
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
            batch = json.load(r)
        if not isinstance(batch, list):
            raise RuntimeError(f"unexpected API response: {batch!r:.200}")
        repos += batch
        if len(batch) < 100:
            return repos
        page += 1


def md_escape(text: str) -> str:
    """Make untrusted text inert: no HTML, no Markdown syntax, no table breakage."""
    text = " ".join(str(text).split())  # collapse newlines/tabs
    text = html.escape(text, quote=False)  # <, >, & -> entities (quote=True would emit "&#x27;", whose # we then escape)
    return MD_SPECIAL.sub(r"\\\1", text)


def select(repos: list[dict], user: str) -> list[dict]:
    keep = [r for r in repos if not r.get("fork") and r.get("name", "").lower() != user.lower()]
    return sorted(keep, key=lambda r: r.get("pushed_at") or "", reverse=True)


def render(repos: list[dict], user: str) -> str:
    rows = ["| Repository | What it is | Lang | ★ | Updated |", "|---|---|---|--:|---|"]
    for r in repos:
        name = r["name"]
        url = f"https://github.com/{urllib.parse.quote(user)}/{urllib.parse.quote(name)}"
        desc = (r.get("description") or "").strip()
        if len(desc) > MAX_DESC:
            desc = desc[: MAX_DESC - 1].rstrip() + "…"
        rows.append("| [{}]({}) | {} | {} | {} | {} |".format(
            md_escape(name), url,
            md_escape(desc) if desc else "—",
            md_escape(r.get("language") or "—"),
            int(r.get("stargazers_count") or 0),
            (r.get("pushed_at") or "")[:10] or "—",
        ))
    return "\n".join(rows)


def splice(readme: str, table: str) -> str:
    pattern = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
    if not pattern.search(readme):
        raise SystemExit(f"markers {START} / {END} not found in README.md")
    return pattern.sub(lambda _: f"{START}\n{table}\n{END}", readme, count=1)


def selftest() -> None:
    evil = "<img src=x onerror=alert(1)> | **bold** [link](javascript:x)\nnext"
    out = md_escape(evil)
    assert "<" not in out and ">" not in out, out
    assert "\n" not in out and "|" not in out.replace("\\|", ""), out
    assert "\\[link\\]\\(javascript:x\\)" in out, out
    assert md_escape("it's A&B") == "it's A&amp;B", md_escape("it's A&B")
    repos = [
        {"name": "old", "fork": False, "pushed_at": "2024-01-01T00:00:00Z"},
        {"name": "forked", "fork": True, "pushed_at": "2026-01-01T00:00:00Z"},
        {"name": USER.lower(), "fork": False, "pushed_at": "2026-02-01T00:00:00Z"},
        {"name": "new", "fork": False, "pushed_at": "2025-01-01T00:00:00Z",
         "description": "x" * 200, "language": "C++", "stargazers_count": 3},
    ]
    picked = select(repos, USER)
    assert [r["name"] for r in picked] == ["new", "old"], picked
    table = render(picked, USER)
    assert "| C\\+\\+ | 3 | 2025-01-01 |" in table and "…" in table, table
    doc = f"a\n{START}\nstale\n{END}\nb"
    assert splice(doc, "T") == f"a\n{START}\nT\n{END}\nb"
    print("selftest ok")


def main() -> None:
    if "--selftest" in sys.argv:
        return selftest()
    table = render(select(fetch_repos(USER), USER), USER)
    old = README.read_text(encoding="utf-8")
    new = splice(old, table)
    if new == old:
        print("README.md unchanged")
        return
    README.write_text(new, encoding="utf-8", newline="\n")
    print("README.md updated")


if __name__ == "__main__":
    main()
