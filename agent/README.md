# Agent loop

Claude keeps Fullspectra growing and healthy on its own, from Gad's Mac, through the Claude
desktop app's **Scheduled** tasks. Six tasks (plus "Fix Fullspectra flags"), one shared rulebook:

| Task | When | What | Playbook |
|---|---|---|---|
| Scout | 06:30, 18:30 | reads publication feeds, queues new tools, updates listings from news, adds mentions | `tasks/scout.md` |
| Listings | hourly 07:05–00:05 | researches ~12 queued tools per run and publishes them (~200/day) | `tasks/listings.md` |
| Audit | 03:45 nightly | build/tests, broken links, re-verifies facts; Sundays improves the category tree | `tasks/audit.md` |
| Stores | Mondays 05:00 | adds official-store price readers so the nightly price check sees more discounts | `tasks/stores.md` |
| Makers | 01:30 nightly | goes looking for developers we don't list yet (GitHub topics, Hugging Face, plugin-format directories, Show HN, itch.io, App Store charts, empty shelves; a different pair of sources each weekday) and queues their best tools | `tasks/makers.md` |
| Retro | Saturdays 05:30 | finds mistakes that keep getting through, changes the rules that let them (max 3 a week, Tier A), reviews earlier changes and reverts the ones that didn't help, points the scout at search misses and empty shelves | `tasks/retro.md` |

**How it improves itself.** Every night the audit's *critic* re-reviews 8 random listings with
fresh eyes and logs each error and the rule that should have caught it (`state/critic.jsonl`).
`npm run scorecard` measures coverage, depth and trust from the content (`reports/scorecard/`).
`npm run usage` reads visitor analytics (PostHog, cookieless, free tier; the agent's own QA left out, likely bots counted apart) into `~/.fullspectra/usage/`,
outside the public repo; each night the audit adds yesterday's visitor counts (counts only) to the day's log. Retro turns those into rule changes, each recorded in
`state/rule-ledger.json` with a metric and a review date, so changes that don't help get reverted.
Retro may change playbooks, the listing skill's steps and code checks; changes to CLAUDE.md, the
brief, Feels, the tree's structure, schema fields and policy are proposals for Gad.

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
