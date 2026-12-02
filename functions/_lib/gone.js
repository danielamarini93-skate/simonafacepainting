// 410 Gone: tells Google these old WordPress / hacked pages are removed for good,
// which drops them from the index faster than a 404 or a redirect.
export async function gone({ request, env }) {
  const page = await env.ASSETS.fetch(new URL('/404.html', request.url));
  return new Response(page.body, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
}
