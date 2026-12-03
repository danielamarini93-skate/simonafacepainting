// Turns a submitted enquiry form into an email for Simona (sent with Resend).
// Pure helpers live here so they can be unit tested without Cloudflare.

const LABELS = {
  name: 'Name', 'job-title': 'Job title', company: 'Company / agency', email: 'Email', phone: 'Phone',
  'event-type': 'Event type', date: 'Event date', time: 'Start time', location: 'Area / postcode', venue: 'Venue / postcode',
  guests: 'Guests', services: 'Services', message: 'Message',
};
const FORMS = { enquiry: 'Quote request', 'corporate-enquiry': 'Corporate enquiry' };
const HONEYPOT = 'nickname'; // hidden field only bots fill in

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (s) => String(s ?? '').replace(/\r/g, '').trim().slice(0, 4000);

/** FormData -> { form, fields: [[label, value]], email, name, spam } */
export function parseEnquiry(fd) {
  const form = FORMS[fd.get('form-name')] ? fd.get('form-name') : 'enquiry';
  const spam = clean(fd.get(HONEYPOT)) !== '';
  const fields = [];
  for (const [key, label] of Object.entries(LABELS)) {
    const v = key === 'services' ? fd.getAll(key).map(clean).filter(Boolean).join(', ') : clean(fd.get(key));
    if (v) fields.push([label, v]);
  }
  const email = clean(fd.get('email'));
  const name = clean(fd.get('name'));
  const valid = name !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return { form, title: FORMS[form], fields, email, name, spam, valid };
}

/** Build the Resend API payload */
export function buildEmail(e, { to, from }) {
  const eventType = e.fields.find(([l]) => l === 'Event type')?.[1];
  const subject = `${e.title}: ${e.name}${eventType ? ` – ${eventType}` : ''}`.slice(0, 150);
  const text = `${e.title} from the website\n\n` + e.fields.map(([l, v]) => `${l}: ${v}`).join('\n') + `\n\nReply to this email to answer ${e.name} directly.`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">
<h2 style="font-size:18px;margin:0 0 12px">${esc(e.title)} from the website</h2>
<table cellpadding="6" style="border-collapse:collapse">${e.fields.map(([l, v]) => `<tr><td style="color:#777;vertical-align:top;white-space:nowrap">${esc(l)}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>
<p style="color:#777;margin-top:16px">Reply to this email to answer ${esc(e.name)} directly.</p></div>`;
  return { from, to: [to], reply_to: e.email, subject, text, html };
}
