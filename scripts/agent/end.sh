#!/bin/bash
# End of every agent-loop run (also after a failure): release the lock.
MAIN="$(cd "$(dirname "$0")/../.." && pwd)"
LOCK="$(git -C "$MAIN" rev-parse --git-common-dir)/agent-loop.lock"
case "$LOCK" in /*) ;; *) LOCK="$MAIN/$LOCK" ;; esac
rm -rf "$LOCK"
