import { describe, it, expect } from 'vitest';
import type { PublicListing } from '../src/lib/agent-feed';
import { runTool, findTool, priceNow, ToolError, type Feed } from '../mcp/src/tools';
import { handleMessage, feedLoader } from '../mcp/src/server';
import { handleHttp } from '../mcp/src/http';

const L = (slug: string, name: string, path: string, cat: string, feels: string[], usd: number, extra: Partial<PublicListing> = {}): PublicListing => ({
  slug, name, page: `https://fullspectra.org/tools/${slug}/`, developer: extra.developer ?? 'Dev', website: 'https://example.com',
  category: cat, category_path: path, summary: `${name} summary.`, sets_it_apart: [], feels, tags: [], runs_on: ['macOS', 'Windows'], formats: ['VST3', 'AU'],
  price: { model: usd === 0 ? 'free' : 'paid', usd, eur: Math.round(usd * 0.9), eur_estimated: false, label: usd === 0 ? 'Free' : `$${usd}` },
  sale: [], level: 'beginner', level_reason: 'Easy.', first_release: '2020', last_update: '2026-01', stores: [], alternatives: [], used_by: [], demos: [], added: '2026-12-01',
  ...extra,
});

const feed: Feed = {
  generated: '2026-12-08', count: 5, feels: ['lush', 'warm', 'dark', 'glitchy', 'playful'],
  listings: [
    L('valhalla-supermassive', 'Supermassive', 'effects/reverb/shimmer', 'Effects › Reverb › Shimmer', ['lush', 'dark'], 0, { developer: 'Valhalla DSP' }),
    L('big-verb', 'Big Verb', 'effects/reverb/shimmer', 'Effects › Reverb › Shimmer', ['lush', 'dark', 'warm'], 199, { sale: [{ currency: 'USD', current: 99, regular: 199, percent_off: 50, store: 'Dev store', url: 'https://example.com', checked: '2026-12-08' }] }),
    L('room-one', 'Room One', 'effects/reverb/rooms', 'Effects › Reverb › Rooms', ['warm'], 49),
    L('glitch-box', 'Glitch Box', 'effects/creative', 'Effects › Creative', ['glitchy', 'dark'], 30),
    L('strudel', 'Strudel', 'code/live-coding', 'Code › Live coding', ['playful'], 0, { runs_on: ['Web'], formats: ['Standalone'] }),
  ],
};
const call = (name: string, args: Record<string, unknown> = {}) => runTool(feed, name, args) as Record<string, any>;

describe('tools', () => {
  it('search ranks name matches first and filters by budget and Feels', () => {
    expect(call('search_tools', { query: 'big verb' }).results[0].slug).toBe('big-verb');
    expect(call('search_tools', { feels: ['dark'], max_price: 50 }).results.map((r: any) => r.slug)).toEqual(['valhalla-supermassive', 'glitch-box']);
    // the sale price counts toward the budget
    expect(call('search_tools', { category: 'Reverb', max_price: 100 }).results.map((r: any) => r.slug)).toContain('big-verb');
  });
  it('search accepts category names and platform aliases', () => {
    expect(call('search_tools', { category: 'Live coding' }).results[0].slug).toBe('strudel');
    expect(call('search_tools', { runs_on: ['Web'] }).total_matches).toBe(1);
  });
  it('treats unknown Feels as search words, rejects unknown categories', () => {
    const r = call('search_tools', { feels: ['shimmer'] });
    expect(r.note).toMatch(/list_feels/);
    expect(r.results.map((x: any) => x.slug)).toEqual(['valhalla-supermassive', 'big-verb']);
    expect(() => call('search_tools', { category: 'Kazoos' })).toThrow(/list_categories/);
  });
  it('finds a tool by slug, name or developer + name', () => {
    expect(findTool(feed, 'Valhalla Supermassive').slug).toBe('valhalla-supermassive');
    expect(findTool(feed, 'big-verb').name).toBe('Big Verb');
    expect(() => findTool(feed, 'Nonexistent Zebra')).toThrow(ToolError);
  });
  it('alternatives: shelf first, then the category with a shared Feel; cheaper only works', () => {
    const r = call('find_alternatives', { tool: 'Big Verb' });
    expect(r.results.map((x: any) => x.slug)).toEqual(['valhalla-supermassive', 'room-one', 'glitch-box']);
    expect(r.results.map((x: any) => x.slug)).not.toContain('strudel');
    expect(call('find_alternatives', { tool: 'Room One', cheaper_only: true }).results.map((x: any) => x.slug)).toEqual(['valhalla-supermassive']);
    expect(call('find_alternatives', { tool: 'Strudel' }).results).toEqual([]);
    expect(call('find_alternatives', { tool: 'Glitch Box', any_category: true }).results.map((x: any) => x.slug)).toContain('valhalla-supermassive');
  });
  it('compare lists shared and unique Feels without a winner', () => {
    const r = call('compare_tools', { tools: ['Supermassive', 'Big Verb'] });
    expect(r.shared_feels).toEqual(['lush', 'dark']);
    expect(r.tools[1].only_this_one).toEqual(['warm']);
  });
  it('current sales and price today', () => {
    expect(call('current_sales').results.map((x: any) => x.slug)).toEqual(['big-verb']);
    expect(priceNow(feed.listings[1], 'USD')).toBe(99);
    expect(priceNow(feed.listings[1], 'EUR')).toBe(179);
  });
  it('feels and categories', () => {
    expect(call('list_feels').feels[0]).toEqual({ feel: 'dark', tools: 3 });
    expect(call('list_categories').categories.find((c: any) => c.path === 'effects').count).toBe(4);
  });
});

describe('protocol', () => {
  const load = async () => feed;
  it('initializes, lists tools and calls one', async () => {
    const init: any = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } }, load);
    expect(init.result.protocolVersion).toBe('2025-03-26');
    expect(init.result.capabilities.tools).toBeTruthy();
    expect(await handleMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }, load)).toBeNull();
    const list: any = await handleMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, load);
    expect(list.result.tools.map((t: any) => t.name)).toContain('find_alternatives');
    expect(list.result.tools[0].run).toBeUndefined();
    const res: any = await handleMessage({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_tool', arguments: { tool: 'strudel' } } }, load);
    expect(res.result.structuredContent.name).toBe('Strudel');
    expect(JSON.parse(res.result.content[0].text).page).toContain('/tools/strudel/');
  });
  it('reports bad input as a tool error, unknown methods as JSON-RPC errors', async () => {
    const bad: any = await handleMessage({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_tool', arguments: {} } }, load);
    expect(bad.result.isError).toBe(true);
    const unknown: any = await handleMessage({ jsonrpc: '2.0', id: 5, method: 'nope' }, load);
    expect(unknown.error.code).toBe(-32601);
  });
  it('HTTP: POST /mcp answers, notifications get 202, GET is 405', async () => {
    const post = (body: unknown) => handleHttp(new Request('https://mcp.example/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify(body) }), load);
    const r = await post({ jsonrpc: '2.0', id: 1, method: 'ping' });
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ jsonrpc: '2.0', id: 1, result: {} });
    expect((await post({ jsonrpc: '2.0', method: 'notifications/initialized' })).status).toBe(202);
    expect((await handleHttp(new Request('https://mcp.example/mcp'), load)).status).toBe(405);
    expect((await handleHttp(new Request('https://mcp.example/mcp', { method: 'POST', body: '{oops' }), load)).status).toBe(400);
  });
  it('feed loader caches and keeps the last good copy when a refresh fails', async () => {
    let calls = 0;
    const fake = (async () => {
      calls++;
      if (calls > 1) throw new Error('down');
      return new Response(JSON.stringify(feed));
    }) as unknown as typeof fetch;
    const loadOnce = feedLoader('https://x/feed.json', 0, fake);
    expect((await loadOnce()).count).toBe(5);
    expect((await loadOnce()).count).toBe(5); // refresh failed, stale copy served
    expect(calls).toBe(2);
  });
});
