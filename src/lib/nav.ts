import { services } from '../data/services';
import { occasions } from '../data/occasions';
export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services', children: services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name })) },
  { href: '/corporate-event-face-painting/', label: 'Events', children: occasions.map((o) => ({ href: `/${o.slug}/`, label: o.name })) },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/areas-we-cover/', label: 'Areas' },
  { href: '/faqs/', label: 'FAQs' },
  { href: '/contact/', label: 'Contact' },
];
