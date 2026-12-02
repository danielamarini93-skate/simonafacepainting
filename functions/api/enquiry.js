// POST /api/enquiry — receives the contact and corporate forms and emails them to Simona.
// Environment (Cloudflare Pages > Settings > Variables and secrets):
//   RESEND_API_KEY   (secret)  Resend API key
//   ENQUIRY_TO       e.g. simonafacepaintinguk@gmail.com
//   ENQUIRY_FROM     e.g. Simona's Face Painting <enquiries@simonafacepainting.co.uk>
//   TURNSTILE_SECRET (secret, optional) Cloudflare Turnstile secret key; checked when set
import { parseEnquiry, buildEmail } from '../_lib/enquiry.js';

const back = (request, path) => Response.redirect(new URL(path, request.url).toString(), 303);

export async function onRequestPost({ request, env }) {
  let fd;
  try { fd = await request.formData(); } catch { return new Response('Bad request', { status: 400 }); }
  const e = parseEnquiry(fd);
  const formPage = e.form === 'corporate-enquiry' ? '/corporate-enquiry/' : '/contact/';

  // Bots fill the hidden field: pretend it worked, send nothing.
  if (e.spam) return back(request, '/thanks/');
  if (!e.valid) return back(request, `${formPage}?error=missing#quote`);

  if (env.TURNSTILE_SECRET) {
    const body = new FormData();
    body.append('secret', env.TURNSTILE_SECRET);
    body.append('response', fd.get('cf-turnstile-response') || '');
    body.append('remoteip', request.headers.get('CF-Connecting-IP') || '');
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const ok = r.ok && (await r.json()).success;
    if (!ok) return back(request, `${formPage}?error=check#quote`);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(buildEmail(e, { to: env.ENQUIRY_TO, from: env.ENQUIRY_FROM })),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return back(request, `${formPage}?error=send#quote`);
  }
  return back(request, '/thanks/');
}

export const onRequestGet = ({ request }) => back(request, '/contact/');
