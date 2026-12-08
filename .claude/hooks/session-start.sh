#!/usr/bin/env bash
# Cloud sessions start from a fresh container: install graphify, refresh the
# code graph, and load the vendored ponytail ruleset (stdout joins the context).
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

command -v graphify >/dev/null 2>&1 || python3 -m pip install -q "graphifyy[sql]==0.9.92" >/dev/null 2>&1
graphify update . >/dev/null 2>&1 || true
cat .claude/ponytail-ultra.md
