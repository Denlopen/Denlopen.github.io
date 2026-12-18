#!/usr/bin/env python3
"""Pre-publish leak check: scans dist/ for corpus-derived canary strings.

Canaries live in scripts/canaries.txt (gitignored, local-only) and contain the
raw strings that must never reach the public site. This script itself holds no
sensitive literals, so it is safe to commit. Exit code 1 means a canary was
found in dist/ -> do not publish.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CANARIES = ROOT / "scripts" / "canaries.txt"
DIST = ROOT / "dist"


def main() -> int:
    if not CANARIES.exists():
        print(f"[leak-check] canary file missing ({CANARIES}); cannot verify. Create it locally.")
        return 0
    canaries = [
        line.strip()
        for line in CANARIES.read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.strip().startswith("#")
    ]
    if not canaries:
        print("[leak-check] canary file empty; nothing to check.")
        return 0
    if not DIST.exists():
        print(f"[leak-check] dist/ missing; run 'npm run build' first.")
        return 0

    hits = []
    files = 0
    for path in DIST.rglob("*"):
        if not path.is_file():
            continue
        files += 1
        try:
            data = path.read_bytes().lower()
        except OSError:
            continue
        for canary in canaries:
            if canary.lower().encode("utf-8") in data:
                hits.append((path.relative_to(ROOT), canary))

    if hits:
        print(f"[leak-check] LEAK: {len(hits)} corpus-derived string(s) in {files} scanned files:")
        for file, canary in hits:
            print(f"  {file}  <-  {canary!r}")
        print("Do not publish. Remove the corpus-derived content and rebuild.")
        return 1
    print(f"[leak-check] clean: {len(canaries)} canaries, {files} files scanned, no hits.")
    return 0


if __name__ == "__main__":
    sys.exit(main())