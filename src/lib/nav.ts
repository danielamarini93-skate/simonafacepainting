import { services } from '../data/services';
import { occasions } from '../data/occasions';
const featuredEvents = ['corporate-event-face-painting', 'brand-activation-glitter-bar', 'family-fun-day-face-painting', 'football-face-painting', 'wedding-face-painting', 'halloween-face-painting-london', 'christmas-face-painting-london'];
export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services', children: services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name })) },
  { href: '/events/', label: 'Events', children: [
    ...featuredEvents.map((slug) => occasions.find((o) => o.slug === slug)!).map((o) => ({ href: `/${o.slug}/`, label: o.name })),
    { href: '/corporate-portfolio/', label: 'Corporate portfolio' },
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
  { href: '/faqs/', label: 'FAQs' },
  { href: '/contact/', label: 'Contact' },
];
