#!/bin/bash
# Start of every agent-loop run: take the lock, bring the agent's own worktree up to date
# with origin/main, and print its path. Exit 3 = another run holds the lock (stop quietly).
# The agent never works in Gad's checkout: it has its own worktree at .claude/worktrees/agent-loop.
set -euo pipefail
MAIN="$(cd "$(dirname "$0")/../.." && pwd)"
WT="$MAIN/.claude/worktrees/agent-loop"
LOCK="$(git -C "$MAIN" rev-parse --git-common-dir)/agent-loop.lock"
case "$LOCK" in /*) ;; *) LOCK="$MAIN/$LOCK" ;; esac
TASK="${1:-run}"
STALE_MIN=180

if ! mkdir "$LOCK" 2>/dev/null; then
  age=$(( ( $(date +%s) - $(stat -f %m "$LOCK") ) / 60 ))
  if [ "$age" -lt "$STALE_MIN" ]; then
    echo "LOCKED by $(cat "$LOCK/task" 2>/dev/null || echo '?') for ${age} min; stopping." >&2
    exit 3
  fi
  echo "Stale lock (${age} min) taken over." >&2
  rm -rf "$LOCK"; mkdir "$LOCK"
fi
echo "$TASK $(date '+%F %T')" > "$LOCK/task"

git -C "$MAIN" fetch -q origin main
if [ ! -e "$WT/.git" ]; then
  git -C "$MAIN" worktree add -q --detach "$WT" origin/main
fi
cd "$WT"
# Anything left over from a crashed run is kept on a rescue branch, never silently lost.
if [ -n "$(git status --porcelain)" ] || [ "$(git rev-list --count origin/main..HEAD)" != "0" ]; then
  git add -A && git commit -qm "agent-loop: leftovers from an interrupted run" || true
  git branch -f "agent-rescue/$(date +%Y%m%d-%H%M%S)" HEAD
  echo "Leftovers saved on a rescue branch." >&2
fi
git checkout -q --detach origin/main
git reset -q --hard origin/main

# Dependencies: reinstall only when the lockfile changed.
SUM=$(shasum package-lock.json | cut -d' ' -f1)
if [ ! -d node_modules ] || [ "$(cat node_modules/.lock-sum 2>/dev/null)" != "$SUM" ]; then
  npm ci --silent --no-audit --no-fund >/dev/null && echo "$SUM" > node_modules/.lock-sum
fi
echo "$WT"
