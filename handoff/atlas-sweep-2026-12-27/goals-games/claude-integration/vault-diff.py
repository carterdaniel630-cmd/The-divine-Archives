#!/usr/bin/env python3
"""Diff the live Vault index (88 entries) against the production repo's 83.

Usage:
    python3 vault-diff.py repo-83.txt

repo-83.txt: one identifier per line. Each line may be a V-number
("V58"), a slug ("the-voynich-manuscript"), a filename, or a title
("The Voynich Manuscript"). Matching is case-insensitive and tolerant
of punctuation.

Output: which live Vault entries are NOT in the repo list (expected: 5),
plus any repo lines that matched nothing (possible renames).
"""
import json
import re
import sys
from pathlib import Path

BASE = Path(__file__).parent
INDEX = json.load(open(BASE / "vault-live-88-index.json"))["entries"]


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def vnum_of(s):
    m = re.search(r"\bv\s?0?(\d{1,2})\b", s, re.I)
    return f"V{int(m.group(1)):02d}" if m else None


def load_repo(path):
    lines = [ln.strip() for ln in open(path, encoding="utf-8") if ln.strip()]
    return lines


def match(line, entries):
    vn = vnum_of(line)
    if vn:
        for e in entries:
            if e["vnum"] == vn:
                return e
        return None
    n = norm(line)
    # exact normalized title hit
    for e in entries:
        if norm(e["title"]) == n:
            return e
    # substring hit either direction
    cands = [e for e in entries if n and (n in norm(e["title"]) or norm(e["title"]) in n)]
    if len(cands) == 1:
        return cands[0]
    return None  # ambiguous or no hit -> reported separately


def main():
    repo_lines = load_repo(sys.argv[1])
    matched_vnums = set()
    unmatched = []
    for ln in repo_lines:
        e = match(ln, INDEX)
        if e:
            matched_vnums.add(e["vnum"])
        else:
            unmatched.append(ln)
    missing = [e for e in INDEX if e["vnum"] not in matched_vnums]
    print(f"Repo lines read: {len(repo_lines)}")
    print(f"Live entries matched: {len(matched_vnums)} / {len(INDEX)}")
    print(f"\nMISSING FROM REPO ({len(missing)}):")
    for e in missing:
        flag = f" [{e['flag']}]" if e.get("flag") else ""
        print(f"  {e['vnum']} — {e['title']}{flag}")
    if unmatched:
        print(f"\nREPO LINES MATCHING NOTHING ({len(unmatched)}):")
        for ln in unmatched:
            print(f"  {ln}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: python3 vault-diff.py repo-83.txt")
    main()
