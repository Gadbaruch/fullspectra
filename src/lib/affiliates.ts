// Affiliate links (docs/affiliates.md). Pure, and no imports on purpose: scripts/agent/affiliates.ts
// runs this file directly with Node's type stripping. Listings always keep the plain official link;
// the tracked one is made here, at build time, only on the buttons visitors click. Order, ranking,
// the public feeds and schema.org data never see it.

export interface Program {
  id: string;
  name: string;
  /** Exact hosts ("www." ignored). Other subdomains, like support sites, never match. */
  hosts: string[];
  /** Where to apply. */
  apply: string;
  /** Added to the link's query, e.g. {"aff": "123"}. */
  params: Record<string, string>;
  /** Or a network link, where {url} becomes the encoded official link. Wins over params. */
  deeplink: string;
}
export interface OutLink { href: string; rel: string; host: string; program?: Program }

const REL = 'nofollow noopener';
const bare = (host: string) => host.toLowerCase().replace(/^www\./, '');

/** A programme earns nothing, and changes nothing, until Gad's ID is filled in. */
export const isActive = (p: Program) => p.deeplink !== '' || Object.keys(p.params).length > 0;

/** Mistakes that would send visitors to a broken or wrong page. The build fails on any. */
export function problems(programs: Program[]): string[] {
  const out: string[] = [];
  const ids = new Set<string>(), hosts = new Set<string>();
  for (const p of programs) {
    if (ids.has(p.id)) out.push(`${p.id}: id used twice`);
    ids.add(p.id);
    if (!p.hosts.length) out.push(`${p.id}: no hosts`);
    for (const h of p.hosts) {
      if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(h) || h.startsWith('www.')) out.push(`${p.id}: "${h}" should be a bare host like example.com`);
      if (hosts.has(h)) out.push(`${p.id}: ${h} belongs to two programmes`);
      hosts.add(h);
    }
    for (const [k, v] of Object.entries(p.params)) if (!k || !v) out.push(`${p.id}: empty parameter "${k}"`);
    if (p.deeplink) {
      if (!p.deeplink.startsWith('https://')) out.push(`${p.id}: deeplink must start with https://`);
      if (p.deeplink.split('{url}').length !== 2) out.push(`${p.id}: deeplink needs {url} exactly once`);
      if (!URL.canParse(p.deeplink.replace('{url}', 'x'))) out.push(`${p.id}: deeplink isn't a valid address`);
    }
  }
  return out;
}

/** The programme that would pay for this link, signed up or not. */
export function programFor(url: string, programs: Program[]): Program | undefined {
  if (!URL.canParse(url)) return undefined;
  const host = bare(new URL(url).host);
  return programs.find((p) => p.hosts.includes(host));
}

/** What to put on an outbound link. `host` is always the real destination, for analytics. */
export function outLink(url: string, programs: Program[]): OutLink {
  const host = URL.canParse(url) ? bare(new URL(url).host) : '';
  const program = programFor(url, programs);
  if (!program || !isActive(program)) return { href: url, rel: REL, host };
  let href: string;
  if (program.deeplink) href = program.deeplink.replace('{url}', () => encodeURIComponent(url));
  else {
    const u = new URL(url);
    for (const [k, v] of Object.entries(program.params)) u.searchParams.set(k, v);
    href = u.toString();
  }
  return { href, rel: `sponsored ${REL}`, host, program };
}
