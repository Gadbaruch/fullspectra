// `npm run affiliates`: which affiliate programmes are on, how many live listings link to each, and
// which other stores and developers are linked most (worth checking for a programme). Reads only.
import { readFile, readdir } from 'node:fs/promises';
import { isActive, problems, programFor, type Program } from '../../src/lib/affiliates.ts';

const ROOT = new URL('../../', import.meta.url);
const programs: Program[] = JSON.parse(await readFile(new URL('data/affiliates.json', ROOT), 'utf8')).programs;
const bad = problems(programs);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }

const covered = new Map<string, Set<string>>(), other = new Map<string, Set<string>>();
const add = (m: Map<string, Set<string>>, k: string, slug: string) => (m.get(k) ?? m.set(k, new Set()).get(k)!).add(slug);
const dir = new URL('data/listings/', ROOT);
for (const f of (await readdir(dir)).filter((x) => x.endsWith('.md'))) {
  const fm = (await readFile(new URL(f, dir), 'utf8')).split(/^---\s*$/m)[1] ?? '';
  if (/^fixture:\s*true/m.test(fm) || !/^status:\s*approved/m.test(fm)) continue;
  if (/^price_model:\s*(free|open-source)\s*$/m.test(fm)) continue; // nothing to sell
  const urls = [/^url:\s*(\S+)/m.exec(fm)?.[1], ...[...(/^stores:\n((?:[ \t-].*\n)*)/m.exec(fm)?.[1] ?? '').matchAll(/url:\s*([^\s,}]+)/g)].map((m) => m[1])];
  for (const raw of urls) {
    const u = raw?.replace(/^["']|["']$/g, '');
    if (!u || !URL.canParse(u)) continue;
    const p = programFor(u, programs);
    if (p) add(covered, p.id, f); else add(other, new URL(u).host.replace(/^www\./, ''), f);
  }
}
console.log('Programmes');
for (const p of programs) console.log(`  ${isActive(p) ? 'ON ' : 'off'}  ${p.name}: ${covered.get(p.id)?.size ?? 0} paid listings${isActive(p) ? '' : `  (apply: ${p.apply})`}`);
console.log('\nMost-linked places without a programme here');
for (const [h, s] of [...other].sort((a, b) => b[1].size - a[1].size).slice(0, 15)) console.log(`  ${s.size}\t${h}`);
