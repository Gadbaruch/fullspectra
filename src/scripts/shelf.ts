import {
  parseState, serializeState, matches, anyActive, rangeText, clickStop, colorAt,
  emptyState, FULL, GRAD, RUNS_LABEL, type FilterState, type RowData,
} from '../lib/filter-core';

const GROUP = { runs: '#6FD3FF', fmt: '#B79CFF' };
const tint = (col: string) => `color:${col};background:${col}0D;box-shadow:inset 0 0 0 1px ${col}2E`;
const OFF = 'color:#9AA3B5;background:#161B23;box-shadow:inset 0 0 0 1px #262D3A';
const X = '<span class="x"><svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"></path></svg></span>';
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function initShelf(root: HTMLElement) {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T & Element>(sel) as T;
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T & Element>(sel)] as T[];
  const feelsAllowed = (root.dataset.feels ?? '').split(',').filter(Boolean);
  const rowsBox = $<HTMLElement>('[data-rows]');
  const rows = $$<HTMLAnchorElement>('[data-rows] > .row').map((el) => ({
    el,
    i: Number(el.dataset.i),
    name: el.dataset.name ?? '',
    added: el.dataset.added ?? '',
    data: {
      price: Number(el.dataset.price),
      level: el.dataset.level ?? '',
      runs: (el.dataset.runs ?? '').split(','),
      fmt: (el.dataset.fmt ?? '').split(','),
      feels: (el.dataset.feels ?? '').split(','),
    } satisfies RowData,
  }));
  // Prices filter and sort in the currency picked in the header.
  const cur = () => (document.documentElement.dataset.cur === 'EUR' ? 'EUR' : 'USD');
  const sym = () => (cur() === 'EUR' ? '€' : '$');
  const applyCur = () => { for (const r of rows) r.data.price = Number(cur() === 'EUR' ? r.el.dataset.priceEur : r.el.dataset.price); };
  applyCur();
  window.addEventListener('fs:currency', () => { applyCur(); render(); });
  const filtersEl = $<HTMLElement>('[data-filters]');
  const openBtn = $<HTMLButtonElement>('[data-open-filters]');

  let s: FilterState = parseState(new URLSearchParams(location.search), feelsAllowed);

  const set = (next: Partial<FilterState>) => {
    s = { ...s, ...next };
    const q = serializeState(s);
    history.replaceState(history.state, '', location.pathname + (q ? `?${q}` : '') + location.hash);
    render();
  };
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  function render() {
    // Feels chips
    for (const b of $$<HTMLButtonElement>('[data-feel]')) {
      const on = s.feels.includes(b.dataset.feel!);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('style', `height:26px;padding:0 9px;${on ? tint(b.dataset.col!) : OFF}`);
    }
    // Keyword tags on tool rows act as feel filters too
    for (const b of $$<HTMLButtonElement>('[data-row-feel]')) b.setAttribute('aria-pressed', String(s.feels.includes(b.dataset.rowFeel!)));
    // Checkboxes
    for (const k of ['runs', 'fmt'] as const) {
      for (const b of $$<HTMLButtonElement>(`button.opt[data-${k}]`)) {
        const on = s[k].includes(b.dataset[k]!);
        b.setAttribute('aria-pressed', String(on));
        (b.querySelector('.box') as HTMLElement).style.background = on ? GROUP[k] : 'none';
      }
    }
    // Sliders
    for (const g of $$<HTMLElement>('[data-slider]')) {
      const k = g.dataset.slider as 'price' | 'level';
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
      val.style.color = txt ? colorAt(cols, (a + b) / 2 / (n - 1)) : '#9AA3B5';
    }
    // Active labels
    const box = $<HTMLElement>('[data-active]');
    const labels: string[] = [];
    for (const k of ['runs', 'fmt'] as const) for (const v of s[k]) labels.push(`<button type="button" class="tag" data-rm="${k}:${esc(v)}" aria-label="Remove filter ${esc(RUNS_LABEL[v] ?? v)}" style="${tint(GROUP[k])}">${esc(RUNS_LABEL[v] ?? v)}${X}</button>`);
    for (const k of ['price', 'level'] as const) {
      const t = rangeText(k, s[k], sym());
      const n = FULL[k][1];
      if (t) labels.push(`<button type="button" class="tag" data-rm="${k}" aria-label="Remove filter ${esc(t)}" style="${tint(colorAt(GRAD[k], (s[k][0] + s[k][1]) / 2 / n))}">${esc(t)}${X}</button>`);
    }
    if (s.feels.length) {
      if (labels.length) labels.push('<span aria-hidden="true" style="width:1px;height:16px;margin:0 6px;background:#2A313F"></span>');
      labels.push('<span style="font-family:var(--mono);font-size:10px;letter-spacing:1.5px;color:#858EA0;margin-right:2px">FEELS</span>');
      for (const f of s.feels) {
        const col = ($<HTMLElement>(`[data-feel="${CSS.escape(f)}"]`)?.dataset.col) ?? '#9AA3B5';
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
      if (ok) shown++;
    }
    if (rowsBox) {
      const sorted = [...rows].sort((x, y) => {
        switch (s.sort) {
          case 'newest': return y.added.localeCompare(x.added) || x.i - y.i;
          case 'price': return x.data.price - y.data.price || x.i - y.i;
          case 'name': return x.name.localeCompare(y.name);
          default: return x.i - y.i;
        }
      });
      sorted.forEach((r) => rowsBox.appendChild(r.el));
    }
    $<HTMLElement>('[data-count]').textContent = `${shown} ${shown === 1 ? 'tool' : 'tools'}`;
    $<HTMLElement>('[data-count-short]').textContent = String(shown);
    $<HTMLElement>('[data-empty]').hidden = !(rows.length && shown === 0);
    const n = s.feels.length + s.runs.length + s.fmt.length + (rangeText('price', s.price) ? 1 : 0) + (rangeText('level', s.level) ? 1 : 0);
    $<HTMLElement>('[data-filter-count]').textContent = n ? String(n) : '';
    $<HTMLSelectElement>('[data-sort]').value = s.sort;
  }

  // Events (delegated so re-rendered labels work)
  root.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button, [data-close-filters]');
    if (!t || !root.contains(t)) return;
    if (t.dataset.feel) return set({ feels: toggle(s.feels, t.dataset.feel) });
    if (t.dataset.rowFeel) return set({ feels: toggle(s.feels, t.dataset.rowFeel) });
    if (t.dataset.runs) return set({ runs: toggle(s.runs, t.dataset.runs) });
    if (t.dataset.fmt) return set({ fmt: toggle(s.fmt, t.dataset.fmt) });
    if (t.dataset.stop) {
      const k = t.closest<HTMLElement>('[data-slider]')!.dataset.slider as 'price' | 'level';
      return set({ [k]: clickStop(s[k], Number(t.dataset.stop)) });
    }
    if (t.dataset.rm) {
      const [k, v] = t.dataset.rm.split(/:(.*)/s);
      if (k === 'price' || k === 'level') return set({ [k]: [...FULL[k]] });
      if (k === 'feel') return set({ feels: s.feels.filter((x) => x !== v) });
      if (k === 'runs' || k === 'fmt') return set({ [k]: s[k].filter((x) => x !== v) });
    }
    if (t.hasAttribute('data-clear')) return set({ ...emptyState(), sort: s.sort });
    if (t.hasAttribute('data-open-filters')) return sheet(true);
    if (t.hasAttribute('data-close-filters')) return sheet(false);
  });
  $<HTMLSelectElement>('[data-sort]').addEventListener('change', (e) => set({ sort: (e.target as HTMLSelectElement).value as FilterState['sort'] }));

  // Mobile filter sheet
  function sheet(open: boolean) {
    filtersEl.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) (filtersEl.querySelector('[data-close-filters]') as HTMLElement).focus();
    else openBtn.focus();
  }
  filtersEl.addEventListener('keydown', (e) => { if (e.key === 'Escape' && filtersEl.classList.contains('open')) sheet(false); });
  matchMedia('(min-width: 861px)').addEventListener('change', (m) => { if (m.matches && filtersEl.classList.contains('open')) sheet(false); });

  render();
}
