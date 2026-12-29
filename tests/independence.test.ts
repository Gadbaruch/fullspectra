import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Our promise to visitors: payment never changes what we list, the order, or what we recommend.
// So affiliate and shop data may be read only where links are drawn or labelled.
const ALLOWED = new Set([
  'src/lib/affiliates.ts', 'src/lib/out.ts', 'src/lib/shops.ts', 'src/lib/stores.ts',
  'src/pages/tools/[slug].astro', 'src/pages/privacy.astro', 'src/components/Footer.astro', 'src/components/Sale.astro', 'src/components/PaidTag.astro',
]);
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : /\.(astro|ts|js|mjs)$/.test(f) ? [p] : [];
});
const READS = /(?:from\s+|import\s*\(?\s*|glob[^\n]*)['"`][^'"`\n]*(?:\/affiliates(?:\.json|\.ts)?|\/out|\/shops|\/stores(?:\.ts)?|data\/stores\/[^'"`\n]*)['"`]/;

describe('independence', () => {
  it('recognises an import of affiliate or shop data', () => {
    for (const s of ["import { isAffiliate } from '../lib/out';", "import f from '../../data/affiliates.json';", "import { shopLinks } from './shops';"]) expect(s).toMatch(READS);
  });
  it('ranking, lists, the kit finder, feeds and the AI connector never read it', () => {
    const all = [...files('src'), ...files('mcp/src')];
    expect(all.length).toBeGreaterThan(50);
    expect(all.filter((f) => !ALLOWED.has(f) && READS.test(readFileSync(f, 'utf8')))).toEqual([]);
  });
  it('labels every link that can be paid', () => {
    for (const f of files('src').filter((x) => x.endsWith('.astro'))) {
      const t = readFileSync(f, 'utf8');
      const links = t.match(/<a\b[^\n]*?\{\.\.\.outAttrs\([\s\S]*?<\/a>/g) ?? [];
      expect(links.length, f).toBe(t.match(/\{\.\.\.outAttrs\(/g)?.length ?? 0);
      for (const l of links) expect(l, f).toContain('<PaidTag ');
    }
  });
});
