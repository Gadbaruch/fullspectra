#!/bin/bash
# Commit what's staged/changed in the agent worktree and push it to main (which deploys).
# Usage: scripts/agent/publish.sh "commit message"   (run from the agent worktree)
# Rebases onto origin/main and retries up to 3 times if someone pushed meanwhile.
set -euo pipefail
MSG="$1"
# Keep listings in the v14 layout (notes in data/notes/, no vs lists, developer defaults deduped).
node scripts/listings/tidy.ts --quiet
git add -A
if git diff --cached --quiet; then echo "Nothing to publish."; exit 0; fi
git commit -qm "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do
  if git push -q origin HEAD:main; then echo "Pushed $(git rev-parse --short HEAD) to main."; exit 0; fi
  git fetch -q origin main
  git rebase -q origin/main || { git rebase --abort; echo "Rebase conflict; not pushed." >&2; exit 1; }
done
echo "Push failed 3 times." >&2; exit 1
