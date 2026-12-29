import {
  parseState, serializeState, matches, priceFor, anyActive, rangeText, clickStop, colorAt,
  emptyState, FULL, GRAD, mergeQuery, rememberState, RUNS_LABEL, INSTRUMENT_LABEL, type SliderKey, TAG_LABEL, TAG_FEEL, TAG_COLOR, type FilterState, type RowData,
} from '../lib/filter-core';

const GROUP = { inst: '#FFB98F', runs: '#6FD3FF', fmt: '#B79CFF', dev: '#8EEBCB' };
const tint = (col: string) => `--c:${col}`;
const OFF = 'color:var(--text-2b);background:var(--chip-off);box-shadow:inset 0 0 0 1px var(--border-3)';
const X = '<span class="x"><svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"></path></svg></span>';
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function initShelf(root: HTMLElement) {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T & Element>(sel) as T;
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T & Element>(sel)] as T[];
  const feelsAllowed = (root.dataset.feels ?? '').split(',').filter(Boolean);
  const rowsBox = $<HTMLElement>('[data-rows]');
  const rows = $$<HTMLAnchorElement>('[data-rows] > .row, [data-pick]').map((el) => ({
    el,
    i: Number(el.dataset.i),
    name: el.dataset.name ?? '',
    added: el.dataset.added ?? '',
    data: {
      price: Number(el.dataset.price),
      level: el.dataset.level ?? '',
      year: el.dataset.year ? Number(el.dataset.year) : undefined,
      scene: el.dataset.scene ? Number(el.dataset.scene) : undefined,
      runs: (el.dataset.runs ?? '').split(','),
      fmt: (el.dataset.fmt ?? '').split(','),
      dev: el.dataset.dev ?? '',
      inst: (el.dataset.inst ?? '').split(',').filter(Boolean),
      feels: (el.dataset.feels ?? '').split(','),
      tags: (el.dataset.tags ?? '').split(',').filter(Boolean),
      opts: undefined as RowData['opts'],
    } satisfies RowData,
    // Per-edition / per-platform prices in both currencies: [{ r: platforms, u: usd, e: eur }].
    optsRaw: el.dataset.opts ? (JSON.parse(el.dataset.opts) as { l: string; r: string[]; u: number; e: number }[]) : [],
  }));
  // Card mode (home, category): each card carries its tools' filter data as JSON.
  type CardRow = RowData & { id: string; dup?: 1; usd: number; eur: number; opts?: { r: string[]; u: number; e: number; price: number }[] };
  // A card is either one link, or (home) a panel with its own link plus one link per shelf inside it;
  // data-in on a shelf link lists which of the card's tools are on that shelf.
  const cards = $$<HTMLElement>('[data-card]').map((el) => ({
    el,
    link: el.matches('a') ? el : el.querySelector<HTMLElement>('[data-card-link]')!,
    subs: [...el.querySelectorAll<HTMLAnchorElement>('a[data-in]')].map((a) => ({ a, base: a.getAttribute('href')!, idx: a.dataset.in!.split(',').map(Number) })),
    base: el.dataset.href ?? el.getAttribute('href')!,
    countEl: el.querySelector<HTMLElement>('[data-card-count]'),
    label: el.querySelector<HTMLElement>('[data-card-count]')?.textContent ?? '',
    items: JSON.parse(el.dataset.card!) as CardRow[],
  }));
  // Prices filter and sort in the currency picked in the header.
  const cur = () => (document.documentElement.dataset.cur === 'EUR' ? 'EUR' : 'USD');
  const sym = () => (cur() === 'EUR' ? '€' : '$');
  const applyCur = () => {
    const eur = cur() === 'EUR';
    for (const r of rows) {
      r.data.price = Number(eur ? r.el.dataset.priceEur : r.el.dataset.price);
      r.data.opts = r.optsRaw.length ? r.optsRaw.map((o) => ({ r: o.r, price: eur ? o.e : o.u })) : undefined;
    }
    for (const c of cards) for (const it of c.items) {
      it.price = eur ? it.eur : it.usd;
      for (const o of it.opts ?? []) o.price = eur ? o.e : o.u;
      if (!it.opts?.length) it.opts = undefined;
    }
  };
  applyCur();
  window.addEventListener('fs:currency', () => { applyCur(); render(); });
  const filtersEl = $<HTMLElement>('[data-filters]');
  const openBtn = $<HTMLButtonElement>('[data-open-filters]');

  // Filters persist while browsing (this tab): remembered in sessionStorage, with any filter the
  // page's own URL sets taking precedence. Back/forward and reload use the remembered state, so a
  // filter turned off elsewhere doesn't come back from an old URL.
  const KEY = 'fs-filters';
  const recall = () => { try { return sessionStorage.getItem(KEY) ?? ''; } catch { return ''; } };
  const nav = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
  const fromUrl = new URLSearchParams(location.search);
  // A developer link carried over from another page only applies if that developer has tools here;
  // instrument values only where the Instrument group is shown (Instruments shelves that mix instruments).
  const knownDevs = new Set([...rows.map((r) => r.data.dev), ...cards.flatMap((c) => c.items.map((it) => it.dev))]);
  const here = {
    feels: (v: string) => feelsAllowed.includes(v),
    dev: (v: string) => knownDevs.has(v),
    inst: (v: string) => !!root.querySelector(`button.opt[data-inst="${CSS.escape(v)}"]`),
  };
  let carried = emptyState();
  let s = emptyState();
  let asFeel: string[] = [];
  const load = (q: URLSearchParams) => {
    carried = parseState(q);
    s = parseState(q, feelsAllowed);
    s.dev = s.dev.filter(here.dev);
    s.inst = s.inst.filter(here.inst);
    // Where a tag's Feel (Experimental, Generative…) exists on this shelf, it is the same filter: show it as the Feel.
    asFeel = s.tags.filter((t) => TAG_FEEL[t] && feelsAllowed.includes(TAG_FEEL[t]));
    s.tags = s.tags.filter((t) => !asFeel.includes(t));
    for (const t of asFeel) if (!s.feels.includes(TAG_FEEL[t])) s.feels = [...s.feels, TAG_FEEL[t]];
  };
  const save = () => {
    const q = serializeState(s);
    history.replaceState(history.state, '', location.pathname + (q ? `?${q}` : '') + location.hash);
    carried = rememberState(s, carried, here);
    // A tag shown here as its Feel is still a tag on pages without that Feel.
    for (const t of asFeel) if (s.feels.includes(TAG_FEEL[t]) && !carried.tags.includes(t)) carried.tags = [...carried.tags, t];
    try { sessionStorage.setItem(KEY, serializeState(carried)); } catch {}
  };
  const set = (next: Partial<FilterState>, forget = false) => {
    s = { ...s, ...next };
    if (forget) { carried = emptyState(); asFeel = []; }
    save();
    render();
  };
  load(nav === 'back_forward' || nav === 'reload' ? new URLSearchParams(recall()) : mergeQuery(recall(), fromUrl));
  save();
  // A page restored from the back/forward cache picks up filters changed on later pages.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    load(new URLSearchParams(recall()));
    save();
    render();
  });
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  // Developers group: first few shown, "Show all" expands, the search box filters by name.
  // A ticked developer always stays visible.
  let devOpen = false;
  const devOpts = $$<HTMLButtonElement>('button.dev-opt');
  const devSearch = $<HTMLInputElement>('[data-dev-search]');
  const devMore = $<HTMLButtonElement>('[data-dev-more]');
  const devName = (slug: string) => devOpts.find((b) => b.dataset.dev === slug)?.querySelector('.dev-name')?.textContent ?? slug;
  function showDevs() {
    const q = (devSearch?.value ?? '').trim().toLowerCase();
    let any = false;
    for (const b of devOpts) {
      const on = s.dev.includes(b.dataset.dev!);
      const vis = q ? b.dataset.name!.includes(q) : devOpen || !b.hasAttribute('data-extra') || on;
      b.hidden = !vis;
      any ||= vis;
    }
    const none = $<HTMLElement>('[data-dev-none]');
    if (none) none.hidden = any;
    if (devMore) {
      devMore.hidden = !!q;
      devMore.setAttribute('aria-expanded', String(devOpen));
      devMore.textContent = devOpen ? 'Show fewer' : `Show all ${devOpts.length}`;
    }
  }
  devSearch?.addEventListener('input', showDevs);

  // Tell the page which tools match, as tinyIds (null = no filter set), for the home page roulette.
  // Kept on window too, for a listener that starts after this one.
  const announce = (ids: string[] | null) => {
    (window as Window & { fsMatches?: string[] | null }).fsMatches = ids;
    window.dispatchEvent(new CustomEvent('fs:matches', { detail: ids }));
  };

  function render() {
    // Feels chips
    for (const b of $$<HTMLButtonElement>('[data-feel]')) {
      const on = s.feels.includes(b.dataset.feel!);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('style', `height:26px;padding:0 9px;${on ? tint(b.dataset.col!) : OFF}`);
    }
    // Tag chips
    for (const b of $$<HTMLButtonElement>('[data-tag]')) {
      const on = s.tags.includes(b.dataset.tag!);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('style', `height:26px;padding:0 9px;${on ? tint(b.dataset.col!) : OFF}`);
    }
    // Keyword tags on tool rows act as feel filters too
    for (const b of $$<HTMLButtonElement>('[data-row-feel]')) b.setAttribute('aria-pressed', String(s.feels.includes(b.dataset.rowFeel!)));
    // Checkboxes
    for (const k of ['inst', 'runs', 'fmt', 'dev'] as const) {
      for (const b of $$<HTMLButtonElement>(`button.opt[data-${k}]`)) {
        const on = s[k].includes(b.dataset[k]!);
        b.setAttribute('aria-pressed', String(on));
        (b.querySelector('.box') as HTMLElement).style.background = on ? GROUP[k] : 'none';
      }
    }
    showDevs();
    const free = s.price[0] === 0 && s.price[1] === 0;
    for (const b of $$<HTMLButtonElement>('[data-free]')) b.setAttribute('aria-pressed', String(free));
    // Sliders
    for (const g of $$<HTMLElement>('[data-slider]')) {
      const k = g.dataset.slider as SliderKey;
      const n = Number(g.dataset.n);
      const [a, b] = s[k];
      const p = (i: number) => `${((i / (n - 1)) * 100).toFixed(3)}%`;
      const cols = GRAD[k];
      (g.querySelector('[data-fill]') as HTMLElement).style.clipPath = `inset(0 ${(((n - 1 - b) / (n - 1)) * 100).toFixed(3)}% 0 ${p(a)})`;
      const [t0, t1] = [...g.querySelectorAll<HTMLElement>('[data-thumb]')];
      t0.style.left = p(a);
      t1.style.left = p(b);
      t0.style.boxShadow = `0 1px 3px rgba(0,0,0,0.6), 0 0 0 2px ${colorAt(cols, a / (n - 1))}`;
      t1.style.boxShadow = `0 1px 3px rgba(0,0,0,0.6), 0 0 0 2px ${colorAt(cols, b / (n - 1))}`;
      g.querySelectorAll<HTMLElement>('[data-stop]').forEach((st) => {
        const i = Number(st.dataset.stop);
        st.setAttribute('aria-pressed', String(i >= a && i <= b));
      });
      const txt = rangeText(k, [a, b], sym());
      const val = g.querySelector('[data-val]') as HTMLElement;
      val.textContent = txt ?? val.dataset.any!;
      if (txt) val.style.setProperty('--a', colorAt(cols, (a + b) / 2 / (n - 1))); else val.style.removeProperty('--a');
    }
    // Active labels
    const box = $<HTMLElement>('[data-active]');
    const labels: string[] = [];
    const labelOf = (k: 'inst' | 'runs' | 'fmt' | 'dev', v: string) => (k === 'dev' ? devName(v) : k === 'inst' ? INSTRUMENT_LABEL[v] ?? v : RUNS_LABEL[v] ?? v);
    for (const k of ['inst', 'runs', 'fmt', 'dev'] as const) for (const v of s[k]) labels.push(`<button type="button" class="tag" data-rm="${k}:${esc(v)}" aria-label="Remove filter ${esc(labelOf(k, v))}" style="${tint(GROUP[k])}">${esc(labelOf(k, v))}${X}</button>`);
    for (const k of ['price', 'level', 'released', 'scene'] as const) {
      const t = rangeText(k, s[k], sym());
      const n = FULL[k][1];
      if (t) labels.push(`<button type="button" class="tag" data-rm="${k}" aria-label="Remove filter ${esc(t)}" style="${tint(colorAt(GRAD[k], (s[k][0] + s[k][1]) / 2 / n))}">${esc(t)}${X}</button>`);
    }
    for (const t of s.tags) labels.unshift(`<button type="button" class="tag" data-rm="tag:${esc(t)}" aria-label="Remove tag ${esc(TAG_LABEL[t] ?? t)}" style="${tint(TAG_COLOR[t] ?? '#9AA3B5')}">${esc(TAG_LABEL[t] ?? t)}${X}</button>`);
    if (s.feels.length) {
      if (labels.length) labels.push('<span aria-hidden="true" style="width:1px;height:16px;margin:0 6px;background:var(--border-2)"></span>');
      labels.push('<span style="font-family:var(--mono);font-size:10px;letter-spacing:1.5px;color:var(--text-3b);margin-right:2px">FEELS</span>');
      for (const f of s.feels) {
        const col = ($<HTMLElement>(`[data-feel="${CSS.escape(f)}"]`)?.dataset.col) ?? 'var(--text-2b)';
        labels.push(`<button type="button" class="tag" data-rm="feel:${esc(f)}" aria-label="Remove feel ${esc(f)}" style="${tint(col)}">${esc(f)}${X}</button>`);
      }
    }
    const active = anyActive(s);
    box.hidden = !active;
    box.innerHTML = active ? labels.join('') + '<button type="button" class="ghost" data-clear>Clear</button>' : '';

    // Rows: filter, then sort
    let shown = 0;
    for (const r of rows) {
      const ok = matches(r.data, s);
      r.el.hidden = !ok;
      // With Runs on set, a tool priced per platform shows the price that applies there
      // (e.g. Windows: "$199 · Desktop" instead of "From $29.99 · iPad").
      const hint = r.el.querySelector<HTMLElement>('[data-opt-hint]');
      const priceEl = r.el.querySelector<HTMLElement>('[data-row-price]');
      if (hint && priceEl && r.data.opts) {
        priceEl.dataset.orig ??= priceEl.innerHTML;
        const p = priceFor(r.data, s);
        const k = p !== r.data.price ? r.optsRaw.findIndex((x, j) => r.data.opts![j].price === p && x.r.some((y) => s.runs.includes(y))) : -1;
        if (k >= 0) {
          const same = r.optsRaw.filter((x) => x.r.some((y) => s.runs.includes(y))).length > 1;
          priceEl.textContent = `${same ? 'From ' : ''}${sym()}${p % 1 ? p.toFixed(2) : p}`;
          hint.textContent = r.optsRaw[k].l;
        } else {
          priceEl.innerHTML = priceEl.dataset.orig;
          hint.textContent = hint.dataset.default ?? '';
        }
      }
      if (ok) shown++;
    }
    // Curated lists: a section whose picks are all filtered out hides with them.
    for (const sec of $$<HTMLElement>('[data-pick-section]')) sec.hidden = !sec.querySelector('[data-pick]:not([hidden])');
    if (rowsBox) {
      const sorted = [...rows].sort((x, y) => {
        switch (s.sort) {
          case 'newest': return y.added.localeCompare(x.added) || x.i - y.i;
          case 'price': return priceFor(x.data, s) - priceFor(y.data, s) || x.i - y.i;
          case 'name': return x.name.localeCompare(y.name);
          default: return x.i - y.i;
        }
      });
      sorted.forEach((r) => rowsBox.appendChild(r.el));
    }
    // Cards: matching count per card, hide empty ones, carry the filters into the link.
    if (cards.length) {
      const found = new Set<string>();
      const q = serializeState({ ...s, sort: 'known' });
      for (const c of cards) {
        const hit = c.items.map((it) => matches(it, s));
        const m = hit.filter(Boolean).length;
        hit.forEach((ok, i) => { if (ok) found.add(c.items[i].id); });
        shown += hit.filter((ok, i) => ok && !c.items[i].dup).length;
        c.el.hidden = active && m === 0;
        c.link.setAttribute('href', c.base + (q ? `?${q}` : ''));
        for (const sub of c.subs) {
          sub.a.toggleAttribute('data-none', active && !sub.idx.some((i) => hit[i]));
          sub.a.setAttribute('href', sub.base + (q ? `?${q}` : ''));
        }
        if (c.countEl) c.countEl.textContent = active ? `${m} of ${c.items.length}` : c.label;
      }
      announce(active ? [...found] : null);
    }
    $<HTMLElement>('[data-count]').textContent = `${shown} ${shown === 1 ? 'tool' : 'tools'}`;
    $<HTMLElement>('[data-count-short]').textContent = String(shown);
    $<HTMLElement>('[data-empty]').hidden = !((rows.length || cards.length) && shown === 0);
    const n = s.feels.length + s.tags.length + s.dev.length + s.inst.length + s.runs.length + s.fmt.length + (rangeText('price', s.price) ? 1 : 0) + (rangeText('level', s.level) ? 1 : 0) + (rangeText('released', s.released) ? 1 : 0) + (rangeText('scene', s.scene) ? 1 : 0);
    $<HTMLElement>('[data-filter-count]').textContent = n ? String(n) : '';
    const sortEl = $<HTMLSelectElement>('[data-sort]');
    if (sortEl) sortEl.value = s.sort;
  }

  // Events (delegated so re-rendered labels work)
  root.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button, [data-close-filters]');
    if (!t || !root.contains(t)) return;
    if (t.dataset.feel) return set({ feels: toggle(s.feels, t.dataset.feel) });
    if (t.dataset.tag) return set({ tags: toggle(s.tags, t.dataset.tag) });
    if (t.dataset.rowFeel) return set({ feels: toggle(s.feels, t.dataset.rowFeel) });
    if (t.dataset.inst) return set({ inst: toggle(s.inst, t.dataset.inst) });
    if (t.dataset.runs) return set({ runs: toggle(s.runs, t.dataset.runs) });
    if (t.dataset.fmt) return set({ fmt: toggle(s.fmt, t.dataset.fmt) });
    if (t.dataset.dev) return set({ dev: toggle(s.dev, t.dataset.dev) });
    if (t.hasAttribute('data-dev-more')) { devOpen = !devOpen; return showDevs(); }
    if (t.dataset.stop) {
      if (dragged) { dragged = false; return; } // a pointer press on the track already set it
      const k = t.closest<HTMLElement>('[data-slider]')!.dataset.slider as SliderKey;
      return set({ [k]: clickStop(s[k], Number(t.dataset.stop)) });
    }
    if (t.dataset.rm) {
      const [k, v] = t.dataset.rm.split(/:(.*)/s);
      if (k === 'price' || k === 'level' || k === 'released' || k === 'scene') return set({ [k]: [...FULL[k]] });
      if (k === 'feel') return set({ feels: s.feels.filter((x) => x !== v) });
      if (k === 'tag') return set({ tags: s.tags.filter((x) => x !== v) });
      if (k === 'inst' || k === 'runs' || k === 'fmt' || k === 'dev') return set({ [k]: s[k].filter((x) => x !== v) });
    }
    if (t.hasAttribute('data-clear')) return set({ ...emptyState(), sort: s.sort }, true);
    if (t.hasAttribute('data-free')) return set({ price: s.price[0] === 0 && s.price[1] === 0 ? [...FULL.price] : [0, 0] });
    if (t.hasAttribute('data-open-filters')) return cardsMode && desktop.matches ? inline(!root.classList.contains('filters-open')) : sheet(true);
    if (t.hasAttribute('data-close-filters')) return sheet(false);
  });
  // Range sliders: press anywhere on a track to move the nearest handle there, then drag it.
  // The stop buttons stay for keyboard use; a pointer press sets `dragged` so its click is ignored.
  let dragged = false;
  for (const g of $$<HTMLElement>('[data-slider]')) {
    const k = g.dataset.slider as SliderKey;
    const n = Number(g.dataset.n);
    const track = g.querySelector<HTMLElement>('.track')!;
    const at = (x: number) => {
      const r = track.getBoundingClientRect();
      return Math.round(Math.max(0, Math.min(1, (x - r.left) / r.width)) * (n - 1));
    };
    let thumb: 0 | 1 | null = null;
    const move = (i: number) => {
      const [a, b] = s[k];
      if (thumb === null) { if (i === a) return; thumb = i < a ? 0 : 1; }
      const next: [number, number] = thumb === 0 ? [Math.min(i, b), b] : [a, Math.max(i, a)];
      if (next[0] !== a || next[1] !== b) set({ [k]: next });
    };
    let active = false;
    const onMove = (e: PointerEvent) => { if (active) move(at(e.clientX)); };
    const end = () => {
      if (!active) return;
      active = false;
      thumb = null;
      track.classList.remove('dragging');
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', end);
      removeEventListener('pointercancel', end);
      setTimeout(() => { dragged = false; }, 0); // after the click that follows pointerup
    };
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      dragged = true;
      active = true;
      const i = at(e.clientX);
      const [a, b] = s[k];
      thumb = i < a ? 0 : i > b ? 1 : a === b ? null : i - a <= b - i ? 0 : 1;
      track.classList.add('dragging');
      addEventListener('pointermove', onMove);
      addEventListener('pointerup', end);
      addEventListener('pointercancel', end);
      move(i);
    });
  }
  $<HTMLSelectElement>('[data-sort]')?.addEventListener('change', (e) => set({ sort: (e.target as HTMLSelectElement).value as FilterState['sort'] }));

  // Home / category (card mode) on desktop: the filter column stays folded away behind the
  // Filters button until opened, or until a filter is already set (shared link).
  const cardsMode = root.dataset.mode === 'cards';
  const desktop = matchMedia('(min-width: 861px)');
  function inline(open: boolean) {
    root.classList.toggle('filters-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
  }
  if (cardsMode && desktop.matches && anyActive(s)) inline(true);

  // Mobile filter sheet
  function sheet(open: boolean) {
    filtersEl.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) (filtersEl.querySelector('[data-close-filters]') as HTMLElement).focus();
    else { openBtn.focus(); window.dispatchEvent(new Event('fs:sheet-closed')); }
  }
  filtersEl.addEventListener('keydown', (e) => { if (e.key === 'Escape' && filtersEl.classList.contains('open')) sheet(false); });
  matchMedia('(min-width: 861px)').addEventListener('change', (m) => { if (m.matches && filtersEl.classList.contains('open')) sheet(false); });

  render();
}
