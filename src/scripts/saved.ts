// The wish list on every page: Save buttons, the count and sale hint in the header, the small message.
// The list stays in this browser (localStorage). Logic: src/lib/saved-core.ts; page: src/pages/saved/.
import {
  MAX_SAVED, SAVED_KEY, SAVED_PATH, SEEN_KEY, hasSaved, newOnSale, parseSaved, parseSeen, withSaved, withoutSaved,
  type SalesFile, type SavedItem,
} from '../lib/saved-core';
import type { Currency } from '../lib/currency';

type W = Window & { fsTrack?: (n: string, p?: Record<string, unknown>) => void };
export const track = (n: string, p?: Record<string, unknown>) => { try { (window as W).fsTrack?.(n, p); } catch {} };
export const todayIso = () => new Date().toISOString().slice(0, 10); // UTC, like the sale dates
export const currency = () => (document.documentElement.dataset.cur === 'EUR' ? 'EUR' : 'USD') as Currency;
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function readSaved(): SavedItem[] {
  try { return parseSaved(localStorage.getItem(SAVED_KEY)); } catch { return []; }
}
/** False when the browser won't store anything (blocked or full). */
export function writeSaved(list: SavedItem[]): boolean {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(list)); } catch { return false; }
  changed();
  return true;
}

/** The same heart as SaveButton.astro, for cards drawn by a script. Call paintSaves() after adding it. */
export const saveButtonHtml = (slug: string, name: string) =>
  `<button type="button" class="save" data-save="${esc(slug)}" data-name="${esc(name)}" aria-pressed="false" aria-label="Save ${esc(name)}" title="Save"><svg class="heart" width="18" height="18" aria-hidden="true"><use href="#i-heart"></use></svg></button>`;

export function paintSaves() {
  const list = new Set(readSaved().map((x) => x.s));
  document.querySelectorAll<HTMLElement>('[data-save]').forEach((b) => {
    const on = list.has(b.dataset.save!);
    b.setAttribute('aria-pressed', String(on));
    const text = b.querySelector('span');
    if (text) {
      text.textContent = on ? 'Saved' : 'Save';
      b.setAttribute('aria-label', `${on ? 'Saved' : 'Save'} ${b.dataset.name}`); // the visible word stays in the name
    } else b.title = on ? 'Saved: click to remove' : 'Save';
  });
  const link = document.getElementById('saved-link');
  if (link) {
    link.hidden = list.size === 0;
    link.querySelector('[data-saved-n]')!.textContent = String(list.size);
  }
  void hint();
}

let salesFile: Promise<SalesFile> | undefined;
/** Quiet header hint: a tool saved on an earlier day is on sale and hasn't been looked at yet. */
async function hint() {
  const el = document.querySelector<HTMLElement>('[data-saved-hint]');
  if (!el) return;
  const today = todayIso();
  // Nothing saved before today: no request at all.
  if (location.pathname.startsWith(SAVED_PATH) || !readSaved().some((x) => x.d !== today)) { el.hidden = true; return; }
  try {
    salesFile ??= fetch('/saved/sales.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    const sales = await salesFile;
    const n = newOnSale(readSaved(), sales, parseSeen(localStorage.getItem(SEEN_KEY)), currency(), today).length;
    el.textContent = n ? `${n} on sale` : '';
    el.hidden = n === 0;
  } catch { salesFile = undefined; el.hidden = true; }
}

let toastT: ReturnType<typeof setTimeout> | undefined;
export function toast(text: string, action?: { label: string; href?: string; run?: () => void }) {
  const box = document.getElementById('sv-toast');
  if (!box) return;
  const p = document.createElement('span');
  p.textContent = text;
  box.replaceChildren(p);
  if (action) {
    const a = document.createElement(action.href ? 'a' : 'button');
    if (a instanceof HTMLAnchorElement) a.href = action.href!;
    else { a.type = 'button'; a.addEventListener('click', () => { box.replaceChildren(); action.run?.(); }); }
    a.textContent = action.label;
    box.append(a);
  }
  const hide = () => {
    clearTimeout(toastT);
    // Never pull it away from someone who is pointing at it or has tabbed to it.
    toastT = setTimeout(() => (box.matches(':hover, :focus-within') ? hide() : box.replaceChildren()), 5000);
  };
  hide();
}

export function save(slug: string) {
  const before = readSaved();
  const next = withSaved(before, [slug], todayIso());
  if (next.length === before.length) return hasSaved(before, slug) ? undefined : toast(`Your list is full (${MAX_SAVED} tools). Remove one first.`);
  if (!writeSaved(next)) return toast("Your browser isn't letting this site save anything. Private mode can do that.");
  track('Save', { slug });
  toast('Saved in this browser.', location.pathname.startsWith(SAVED_PATH) ? undefined : { label: 'See your list', href: SAVED_PATH });
}
/** Several at once (kit results). What was saved already keeps its date, and Undo puts the list back as it was. */
export function saveAll(slugs: string[], from: string) {
  const before = readSaved();
  const next = withSaved(before, slugs, todayIso());
  const n = next.length - before.length;
  if (n < slugs.filter((s) => !hasSaved(before, s)).length) return toast(`Your list has no room for all of these (${MAX_SAVED} tools at most). Remove some first.`);
  if (!n) return;
  if (!writeSaved(next)) return toast("Your browser isn't letting this site save anything. Private mode can do that.");
  track('Save all', { from, tools: n });
  toast(`${n} ${n === 1 ? 'tool' : 'tools'} saved in this browser.`, { label: 'Undo', run: () => { writeSaved(before); } });
}
export function unsave(slug: string, name: string) {
  const before = readSaved();
  if (!writeSaved(withoutSaved(before, slug))) return;
  track('Unsave', { slug });
  toast(`${name} removed.`, { label: 'Undo', run: () => { if (writeSaved(before)) track('Save', { slug }); } });
}

/** Tells this page the list changed; other tabs hear it through `storage`. */
function changed() {
  paintSaves();
  window.dispatchEvent(new Event('fs:saved'));
}

document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-save]');
  if (!b) return;
  const slug = b.dataset.save!;
  if (hasSaved(readSaved(), slug)) unsave(slug, b.dataset.name ?? slug); else save(slug);
});
addEventListener('storage', (e) => { if (e.key === SAVED_KEY || e.key === null) changed(); });
addEventListener('pageshow', (e) => { if (e.persisted) changed(); }); // back button: the page may be older than the list
addEventListener('fs:currency', () => void hint());
paintSaves();
