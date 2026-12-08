import { describe, it, expect } from 'vitest';
import { listingMarkdown, type PublicListing } from '../src/lib/agent-feed';

const p: PublicListing = {
  slug: 'strudel', name: 'Strudel', page: 'https://fullspectra.org/tools/strudel/', developer: 'Strudel contributors', website: 'https://strudel.cc',
  category: 'Code › Live coding', category_path: 'code/live-coding', summary: 'Live coding patterns in the browser.',
  sets_it_apart: ['Runs in the browser with nothing to install.'], feels: ['playful', 'experimental'], tags: [], runs_on: ['Web'], formats: ['Standalone'],
  price: { model: 'open-source', usd: 0, eur: 0, eur_estimated: false, label: 'Free' }, sale: [], level: 'intermediate', level_reason: 'You write code.',
  first_release: '2022-03', last_update: '2026-11', stores: [], alternatives: ['tidalcycles'], used_by: [], demos: [], added: '2026-12-01',
};

describe('listingMarkdown', () => {
  it('writes the key facts and resolves alternative names', () => {
    const md = listingMarkdown(p, (s) => (s === 'tidalcycles' ? 'TidalCycles' : s));
    expect(md).toContain('## Strudel');
    expect(md).toContain('- Price: Free');
    expect(md).toContain('- Alternatives: TidalCycles');
    expect(md).toContain('  - Runs in the browser with nothing to install.');
  });
  it('leaves out empty fields', () => {
    const md = listingMarkdown(p);
    expect(md).not.toContain('On sale');
    expect(md).not.toContain('Used by');
    expect(md).not.toContain('Licence');
  });
});
