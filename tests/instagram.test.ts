import { describe, it, expect } from 'vitest';
import { errorKind, handle, handlesIn, newPosts, pick, type State } from '../scripts/discover/instagram-lib.ts';

const now = new Date('2026-12-24T12:00:00Z');
const state = (s: Partial<State> = {}): State => ({ seen: {}, checked: {}, unreadable: {}, ...s });

describe('Instagram reader', () => {
  it('accepts only plain handles (they go into an API expression)', () => {
    expect(handle('@Minimal.Audio')).toBe('minimal.audio');
    for (const bad of ['a){id}', 'a b', '', 'p', 'reel', 'x'.repeat(31)]) expect(handle(bad), bad).toBeUndefined();
  });
  it('finds accounts in listings, not post links', () => {
    expect(handlesIn('https://www.instagram.com/ableton https://instagram.com/Ableton/ https://www.instagram.com/p/DhOMRW/ https://www.instagram.com/reel/X/')).toEqual(['ableton']);
  });
  it('reads the least recently checked first and rests unreadable accounts', () => {
    const s = state({ checked: { a: '2026-12-24', b: '2026-12-20' }, unreadable: { c: '2026-12-20', d: '2026-11-01' } });
    expect(pick(['a', 'b', 'c', 'd', 'e', 'e'], s, 3, now)).toEqual(['d', 'e', 'b']);
  });
  it('keeps recent unseen posts', () => {
    const m = (id: string, timestamp: string) => ({ id, timestamp, permalink: `https://www.instagram.com/p/${id}/` });
    const got = newPosts('x', [m('new', '2026-12-23T10:00:00+0000'), m('seen', '2026-12-23T10:00:00+0000'), m('old', '2026-11-01T10:00:00+0000')], state({ seen: { seen: '2026-12-23' } }), 14, now);
    expect(got).toEqual([{ id: 'new', account: 'x', link: 'https://www.instagram.com/p/new/', date: '2026-12-23', caption: '' }]);
  });
  it('tells a bad account from a bad token', () => {
    expect(errorKind({ code: 110, error_subcode: 2207013 })).toBe('account');
    expect(errorKind({ code: 190 })).toBe('token');
    expect(errorKind({ code: 10 })).toBe('permission');
    expect(errorKind({ code: 4 })).toBe('limit');
  });
});
