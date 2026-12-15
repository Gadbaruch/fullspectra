// Downloads a preview image for every demo video into public/thumbs/yt/<id>.jpg, once.
// The site serves these from our own domain, so visitors make no request to YouTube
// until they press play. Re-run after adding listings: `npm run thumbs`.
// Videos use mqdefault (320×180); shorts use hqdefault (cropped to 9:16 in CSS).
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'public/thumbs/yt');
await mkdir(out, { recursive: true });

const demos = new Map(); // id -> kind
for (const dir of ['data/listings', 'data/fixtures']) {
  let files = [];
  try { files = await readdir(join(root, dir)); } catch { continue; }
  for (const f of files.filter((x) => x.endsWith('.md'))) {
    const fm = (await readFile(join(root, dir, f), 'utf8')).split(/^---$/m)[1] ?? '';
    // Parsed as YAML, so block style and one-line {"youtube_id": "…"} lists both work.
    for (const d of parse(fm)?.demos ?? []) if (d.youtube_id) demos.set(d.youtube_id, d.kind ?? 'video');
  }
}

let got = 0, have = 0, missing = [];
for (const [id, kind] of demos) {
  const file = join(out, `${id}.jpg`);
  try { await access(file); have++; continue; } catch {}
  const res = await fetch(`https://i.ytimg.com/vi/${id}/${kind === 'short' ? 'hqdefault' : 'mqdefault'}.jpg`);
  if (!res.ok) { missing.push(id); continue; }
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  got++;
}
console.log(`demo thumbs: ${got} downloaded, ${have} already here, ${missing.length} unavailable${missing.length ? ` (${missing.join(', ')})` : ''}`);
