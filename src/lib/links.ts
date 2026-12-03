// FAQ answers can contain internal links written as [text](/path/).
// linkify() turns them into <a> tags for the page; plain() strips them for schema.org.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const linkify = (s: string) => esc(s).replace(LINK, (_, t, href) => `<a href="${href}">${t}</a>`);
export const plain = (s: string) => s.replace(LINK, '$1');
