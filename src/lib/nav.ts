import { services } from '../data/services';
import { occasions } from '../data/occasions';
const link = (slug: string) => { const o = occasions.find((x) => x.slug === slug)!; return { href: `/${o.slug}/`, label: o.name }; };
export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services', children: [...services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name })), { href: '/faqs/', label: 'FAQs' }] },
  { href: '/corporate-brand-entertainment/', label: 'Corporate', children: [
    { href: '/corporate-brand-entertainment/', label: 'Corporate & brand entertainment' },
    ...['corporate-glitter-bar', 'luxury-glitter-bar', 'family-fun-day-face-painting', 'brand-activation-glitter-bar', 'product-launch-entertainment', 'corporate-christmas-party-entertainment'].map(link),
    { href: '/corporate-portfolio/', label: 'Corporate portfolio' },
    { href: '/corporate-enquiry/', label: 'Corporate enquiry' },
  ] },
  { href: '/events/', label: 'Events', children: [
    ...['birthday-party-face-painter-london', 'private-party-face-painting', 'wedding-face-painting', 'festival-glitter-bar', 'halloween-face-painting-london', 'christmas-face-painting-london'].map(link),
    { href: '/events/', label: 'All events →' },
  ] },
  { href: '/gallery/', label: 'Gallery', children: [
    { href: '/gallery/', label: 'Full gallery' },
    { href: '/face-paint-ideas/', label: 'Face paint ideas' },
    { href: '/corporate-portfolio/', label: 'Corporate portfolio' },
    { href: '/reviews/', label: 'Reviews' },
  ] },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/areas-we-cover/', label: 'Areas' },
  { href: '/contact/', label: 'Contact' },
];
