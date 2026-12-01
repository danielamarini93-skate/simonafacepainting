import { services } from '../data/services';
import { occasions } from '../data/occasions';
const link = (slug: string) => { const o = occasions.find((x) => x.slug === slug)!; return { href: `/${o.slug}/`, label: o.name }; };
// Top navigation: only the most important pages. Everything else lives in the footer.
export const nav = [
  { href: '/services/', label: 'Services', children: [
    ...services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name })),
    ...['birthday-party-face-painter-london', 'wedding-face-painting', 'halloween-face-painting-london'].map(link),
    { href: '/events/', label: 'All events →' },
  ] },
  { href: '/corporate-brand-entertainment/', label: 'Corporate', children: [
    { href: '/corporate-brand-entertainment/', label: 'Corporate & brand events' },
    ...['corporate-glitter-bar', 'luxury-glitter-bar', 'family-fun-day-face-painting', 'brand-activation-glitter-bar', 'corporate-christmas-party-entertainment'].map(link),
    { href: '/corporate-portfolio/', label: 'Our corporate work' },
  ] },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/areas-we-cover/', label: 'Areas' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
