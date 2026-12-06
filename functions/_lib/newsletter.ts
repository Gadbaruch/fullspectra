// Newsletter signup behind an adapter. Buttondown is the default; swap by adding another provider.
export type SubscribeResult = { ok: true } | { ok: false; reason: 'not-configured' | 'invalid' | 'provider-error' };

export interface NewsletterProvider {
  subscribe(email: string): Promise<SubscribeResult>;
}

export class NotConfigured implements NewsletterProvider {
  async subscribe(): Promise<SubscribeResult> { return { ok: false, reason: 'not-configured' }; }
}

export class Buttondown implements NewsletterProvider {
  constructor(private apiKey: string) {}
  async subscribe(email: string): Promise<SubscribeResult> {
    const r = await fetch('https://api.buttondown.com/v1/subscribers', {
      method: 'POST',
      headers: { Authorization: `Token ${this.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: email, tags: ['website'] }),
    });
    // 409/400 "already subscribed" counts as success for the visitor.
    if (r.ok || r.status === 409) return { ok: true };
    const text = await r.text();
    if (r.status === 400 && /already/i.test(text)) return { ok: true };
    console.error('buttondown', r.status, text.slice(0, 200));
    return { ok: false, reason: 'provider-error' };
  }
}

export function newsletter(env: { BUTTONDOWN_API_KEY?: string }): NewsletterProvider {
  return env.BUTTONDOWN_API_KEY ? new Buttondown(env.BUTTONDOWN_API_KEY) : new NotConfigured();
}

export const isEmail = (s: string) => s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
