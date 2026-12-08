# Agent loop

Claude keeps Fullspectra growing and healthy on its own, from Gad's Mac, through the Claude
desktop app's **Scheduled** tasks. Four tasks, one shared rulebook:

| Task | When | What | Playbook |
|---|---|---|---|
| Scout | 06:30, 18:30 | reads publication feeds, queues new tools, updates listings from news, adds mentions | `tasks/scout.md` |
| Listings | hourly 07:05–00:05 | researches ~6 queued tools per run and publishes them (~100/day) | `tasks/listings.md` |
| Audit | 03:45 nightly | build/tests, broken links, re-verifies facts; Sundays improves the category tree | `tasks/audit.md` |
| Stores | Mondays 05:00 | adds official-store price readers so the nightly price check sees more discounts | `tasks/stores.md` |

Shared rules: `LOOP.md`. State: `queue.json`, `state/`, `feeds.json` (all committed, so the
agent remembers between runs). What it did: `reports/loop/<date>.md`.

**How it stays out of your way:** it works only in its own worktree
(`.claude/worktrees/agent-loop`, detached at `origin/main`), never in your checkout. One run at a
time (a lock in `.git/agent-loop.lock`; stale after 3 h). Leftovers from a crashed run are saved
on an `agent-rescue/<time>` branch. Your checkout's `main` falls behind as it pushes, so
`git pull` before you work.

**Pause / stop:** toggle the tasks off in the app's Scheduled list. **Change behaviour:** edit the
playbooks (the scheduled prompts only point at them). **Runs need** the app open and the Mac
awake; a missed run happens at the next launch.

Scripts: `scripts/agent/begin.sh` · `publish.sh` · `end.sh` · `npm run feeds` ·
`npm run linkcheck` · `npm run discover`.
