import { describe, it, expect, vi, afterEach } from 'vitest';
// @ts-ignore plain JS module for Cloudflare
import { parseEnquiry, buildEmail } from '../../functions/_lib/enquiry.js';
// @ts-ignore
import { onRequestPost } from '../../functions/api/enquiry.js';

const fd = (o: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) (Array.isArray(v) ? v : [v]).forEach((x) => f.append(k, x));
  return f;
};
const env = { RESEND_API_KEY: 'k', ENQUIRY_TO: 'simona@example.com', ENQUIRY_FROM: 'Site <enquiries@example.com>' };
const post = (body: FormData) => new Request('https://site.test/api/enquiry', { method: 'POST', body });

afterEach(() => vi.unstubAllGlobals());

describe('enquiry email', () => {
  it('collects fields, joins services and escapes HTML', () => {
    const e = parseEnquiry(fd({ 'form-name': 'corporate-enquiry', name: 'Ann <b>', email: 'ann@co.uk', company: 'Acme', services: ['Glitter bar', 'Face painting'], 'event-type': 'Summer party', nickname: '' }));
    expect(e.valid).toBe(true);
    expect(e.spam).toBe(false);
    const m = buildEmail(e, { to: env.ENQUIRY_TO, from: env.ENQUIRY_FROM });
    expect(m.subject).toBe('Corporate enquiry: Ann <b> – Summer party');
    expect(m.reply_to).toBe('ann@co.uk');
    expect(m.text).toContain('Services: Glitter bar, Face painting');
    expect(m.text).toContain('Company / agency: Acme');
    expect(m.html).toContain('Ann &lt;b&gt;');
  });

  it('includes the event date and start time', () => {
    const e = parseEnquiry(fd({ 'form-name': 'enquiry', name: 'Cy', email: 'cy@x.com', date: '2027-03-14', time: '14:30' }));
    const m = buildEmail(e, { to: env.ENQUIRY_TO, from: env.ENQUIRY_FROM });
    expect(m.text).toContain('Event date: 2027-03-14');
    expect(m.text).toContain('Start time: 14:30');
  });

  it('sends to Resend and redirects to the thank-you page', async () => {
    const fetchMock = vi.fn(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const res = await onRequestPost({ request: post(fd({ 'form-name': 'enquiry', name: 'Bo', email: 'bo@x.com', message: 'Hi' })), env });
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('https://site.test/thanks/');
    const [url, init] = fetchMock.mock.calls[0] as any;
    expect(url).toBe('https://api.resend.com/emails');
    expect(JSON.parse(init.body).to).toEqual(['simona@example.com']);
  });

  it('silently drops bot submissions (honeypot filled)', async () => {
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    const res = await onRequestPost({ request: post(fd({ name: 'x', email: 'x@x.com', nickname: 'bot' })), env });
    expect(res.headers.get('location')).toBe('https://site.test/thanks/');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends people back to the form with an error if the email fails or details are missing', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('bad', { status: 500 })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let res = await onRequestPost({ request: post(fd({ 'form-name': 'corporate-enquiry', name: 'C', email: 'c@c.com' })), env });
    expect(res.headers.get('location')).toBe('https://site.test/corporate-enquiry/?error=send#quote');
    res = await onRequestPost({ request: post(fd({ name: 'C', email: 'not-an-email' })), env });
    expect(res.headers.get('location')).toBe('https://site.test/contact/?error=missing#quote');
  });

  it('checks Turnstile when a secret is configured', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ success: false }))));
    const res = await onRequestPost({ request: post(fd({ name: 'D', email: 'd@d.com' })), env: { ...env, TURNSTILE_SECRET: 's' } });
    expect(res.headers.get('location')).toBe('https://site.test/contact/?error=check#quote');
  });
});
