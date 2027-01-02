// Build warnings for mistakes the fresh-eye review kept finding (retro, 2 Jan 2027).
// Only for listings added from LINT_FROM on; older ones are fixed when they're next re-checked.
export const LINT_FROM = '2027-01-03';

/** How we researched something is a curator note, not something to tell visitors. */
const REMARK = /\b(seen (in|as) (a )?search|(from|via|per|in) (web )?search( results?)?\b|\(?search results?\b|(from|in) this session|refus(es|ed) (us|our)|blocks (us|our)|our reader|not re-?read)/i;
const SAYS_NONE = /\b(not stated|doesn['’]t (say|state)|none (stated|given)|no (system )?requirements|not given)\b/i;

type Lintable = {
  added: Date; platforms: readonly string[]; platforms_note?: string; price_note?: string; last_update_note?: string;
  difficulty_reason?: string; developer_note?: string; used_by_note?: string; community?: { sentiment?: string };
};

/** `d` has its developer's defaults filled in. */
export function lintListing(d: Lintable): string[] {
  if (d.added.toISOString().slice(0, 10) < LINT_FROM) return [];
  const out: string[] = [];
  const text = {
    platforms_note: d.platforms_note, price_note: d.price_note, last_update_note: d.last_update_note,
    difficulty_reason: d.difficulty_reason, developer_note: d.developer_note, used_by_note: d.used_by_note,
    'community.sentiment': d.community?.sentiment,
  };
  for (const [k, v] of Object.entries(text)) {
    const m = v?.match(REMARK);
    if (m) out.push(`${k} tells visitors how we researched it ("${m[0]}"): move that to the notes file`);
  }
  const note = d.platforms_note ?? '';
  if (d.platforms.some((p) => p === 'macOS' || p === 'Windows') && !/\d/.test(note) && !SAYS_NONE.test(note)) {
    out.push('platforms_note has no system versions: copy the minimums from the maker, or write "system requirements not stated"');
  }
  return out;
}
