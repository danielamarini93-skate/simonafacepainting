// Occasion landing pages (/<slug>/) — each targets one kind of booking people search for.
import type { Category } from '../lib/gallery';

export interface Occasion {
  slug: string;
  name: string;            // nav / card label
  title: string;           // H1
  metaTitle: string;
  metaDescription: string;
  lead: string;
  heroImage: string;       // gallery file
  intro: string[];
  includes: { title: string; text: string }[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
  gallery: Category[];
  waText: string;
}

export const occasions: Occasion[] = [
  {
    slug: 'corporate-event-face-painting',
    name: 'Corporate events',
    title: 'Corporate Event Face Painting & Glitter in London',
    metaTitle: 'Corporate Event Face Painting London | Glitter Bars',
    metaDescription: 'Face painting and glitter bars for staff parties, family fun days, store events and brand activations in London. Trusted by Pret, LinkedIn & Decathlon.',
    lead: 'Staff parties, family days, store events and brand activations.',
    heroImage: 'corporate-f17a3a57.jpg',
    intro: [
      'A face painter or glitter bar gives guests something to queue for, talk about and photograph. We’ve painted for teams and customers at Pret A Manger, LinkedIn, Decathlon and the Francis Crick Institute, and we know how to keep a corporate event running smoothly.',
      'We can match designs to your brand colours or campaign, paint adults and children, and bring extra artists so big groups don’t wait.',
    ],
    includes: [
      { title: 'Brand-matched designs', text: 'Colours, logos-inspired motifs or a themed menu created for your event.' },
      { title: 'Several artists', text: 'Scale up for busy fun days so queues keep moving: around 10–15 guests per artist per hour.' },
      { title: 'Professional & insured', text: 'DBS checked, Public Liability Insurance, skin-safe products and a tidy, branded-friendly set-up.' },
    ],
    goodFor: ['Staff & Christmas parties', 'Family fun days', 'Store openings & in-store events', 'Brand activations & PR launches', 'Summer parties & festivals', 'Trade shows & exhibitions'],
    faqs: [
      { q: 'How much does corporate face painting cost?', a: 'Corporate bookings start from £190 for 2 hours (up to about 30–35 guests). Larger events with several artists are quoted per event. Message us with your date, venue and guest numbers.' },
      { q: 'Can you match our brand colours or theme?', a: 'Yes. We can create a small menu of designs in your brand colours or around your campaign theme.' },
      { q: 'Can you provide paperwork for our venue?', a: 'Yes. We hold Public Liability Insurance and DBS checks, and can share the details your venue or events team needs when you book.' },
    ],
    gallery: ['corporate', 'adults', 'glitter-bar'],
    waText: "Hi Simona! I'd like a quote for a corporate event.\nCompany / venue: \nDate: \nNumber of guests: ",
  },
  {
    slug: 'wedding-face-painting',
    name: 'Weddings',
    title: 'Wedding Face Painting & Glitter Bar in London',
    metaTitle: 'Wedding Face Painting & Glitter Bar | London',
    metaDescription: 'Elegant face art and a glitter bar for wedding guests of all ages in London and the surrounding areas. Packages from £320 for 3 hours. DBS checked & insured.',
    lead: 'Elegant face art and glitter for guests of every age.',
    heroImage: 'adults-78a94b70.jpg',
    intro: [
      'A glitter bar or face painter keeps little guests happy during speeches and photos, and gives adults a touch of sparkle for the dance floor.',
      'For adults we paint delicate florals, pearls and festival-style glitter matched to your colour scheme; for children, all their favourite designs.',
    ],
    includes: [
      { title: 'Matched to your theme', text: 'Colours and motifs chosen to suit your flowers, dress code or wedding style.' },
      { title: 'Children kept happy', text: 'A calm, fun activity during the drinks reception, photos and speeches.' },
      { title: 'Glitter for the party', text: 'Eco-friendly glitter looks for adults as the evening starts.' },
    ],
    goodFor: ['Drinks receptions', 'Children’s corners', 'Evening parties', 'Hen parties', 'Engagement parties'],
    faqs: [
      { q: 'How much does wedding face painting cost?', a: 'Wedding packages start from £320 for 3 hours, for up to about 45–50 guests. We’ll tailor a quote to your timings and guest numbers.' },
      { q: 'Can you paint adults as well as children?', a: 'Yes. Adults usually choose elegant eye designs, florals, pearls or glitter, while children pick their favourite characters.' },
      { q: 'Do you need a table and space at the venue?', a: 'Just a small area with good light is ideal. We can bring a table and chairs if needed.' },
    ],
    gallery: ['adults', 'glitter-bar', 'kids'],
    waText: "Hi Simona! I'd love a quote for our wedding.\nDate: \nVenue: \nNumber of guests: ",
  },
  {
    slug: 'school-fair-face-painting',
    name: 'School fairs & fun days',
    title: 'Face Painting for School Fairs, Fêtes & Fun Days',
    metaTitle: 'School Fair & Fun Day Face Painting | London',
    metaDescription: 'Face painting and glitter tattoos for school fairs, PTA events, fêtes, festivals and community fun days across London. Quick designs, pay-per-face options.',
    lead: 'Quick, colourful designs to keep queues moving.',
    heroImage: 'kids-1bf337db.jpg',
    intro: [
      'School fairs and fun days need a face painter who is fast as well as good. We offer simpler “express” designs, about 2 minutes each, so up to 15 children an hour per artist, and glitter tattoos to keep queues moving.',
      'We can work pay-per-face so your PTA or event keeps a share, or for a fixed fee. Just tell us what works best for your event.',
    ],
    includes: [
      { title: 'Express design menu', text: 'Favourites like tigers, butterflies, superheroes and unicorns, painted quickly and beautifully.' },
      { title: 'Pay-per-face option', text: 'A monetised set-up for fundraisers, arranged in advance.' },
      { title: 'Glitter tattoos', text: 'Long-lasting sparkle in seconds, perfect for big numbers.' },
    ],
    goodFor: ['School summer & Christmas fairs', 'PTA fundraisers', 'Church & community fêtes', 'Festivals', 'Sports days & club events'],
    faqs: [
      { q: 'How many children can you paint per hour?', a: 'Around 10 detailed designs or up to 15 express designs per hour, per artist. For bigger fairs we can bring more artists.' },
      { q: 'Can you work pay-per-face?', a: 'Yes. Pay-per-face and other monetised set-ups can be arranged in advance.' },
      { q: 'What do you need on the day?', a: 'A covered spot if it’s outdoors and good light. We can bring a gazebo, table and chairs if needed.' },
    ],
    gallery: ['kids', 'glitter-tattoos'],
    waText: "Hi Simona! I'd like a quote for a school fair / fun day.\nSchool or event: \nDate: \nExpected number of children: ",
  },
  {
    slug: 'halloween-face-painting-london',
    name: 'Halloween',
    title: 'Halloween Face Painting in London',
    metaTitle: 'Halloween Face Painting London | Parties & Events',
    metaDescription: 'Spooky Halloween face painting in London: skeletons, witches, scars, spiders and Day of the Dead sugar skulls for parties, venues and events. Book early for October.',
    lead: 'Spooky, sweet or seriously scary, for kids and grown-ups.',
    heroImage: 'seasonal-48996fe6.jpg',
    intro: [
      'For Halloween we paint everything from cute pumpkins and friendly ghosts for little ones to skeletons, witches, spider webs and realistic special-effects scars for adults.',
      'October weekends fill up fast, so message us early for Halloween parties, venue events and trick-or-treat gatherings.',
    ],
    includes: [
      { title: 'Spooky menu', text: 'Skeletons, witches, bats, spiders, pumpkins, zombies and more.' },
      { title: 'Special effects', text: 'Scars, wounds and stitches for adults who want to scare.' },
      { title: 'Day of the Dead', text: 'Detailed sugar skulls with flowers and gems.' },
    ],
    goodFor: ['Halloween parties', 'Venue & bar events', 'Shopping centre events', 'School discos', 'Day of the Dead celebrations'],
    faqs: [
      { q: 'When should I book for Halloween?', a: 'As early as possible: the weekends before 31 October book up first.' },
      { q: 'Do you do scary designs for adults?', a: 'Yes, including special-effects scars and wounds, skeletons and sugar skulls. Full-face SFX takes longer, so tell us when you book.' },
      { q: 'Are the designs suitable for young children?', a: 'Yes. Little ones can choose friendly designs like pumpkins, bats, cats and ghosts.' },
    ],
    gallery: ['seasonal'],
    waText: "Hi Simona! I'd like a quote for a Halloween event.\nDate: \nArea / venue: \nNumber of guests: ",
  },
  {
    slug: 'christmas-face-painting-london',
    name: 'Christmas',
    title: 'Christmas Face Painting & Glitter in London',
    metaTitle: 'Christmas Face Painting London | Parties & Grottos',
    metaDescription: 'Festive face painting and glitter in London: reindeer, Grinches, snowflakes and elves for Christmas parties, grottos, school fairs and staff events.',
    lead: 'Reindeer, Grinches, snowflakes and festive sparkle.',
    heroImage: 'seasonal-cf601c41.jpg',
    intro: [
      'Add festive magic to Christmas parties, grottos, school fairs and staff events. We paint reindeer, snowmen, elves, Grinches, gingerbread and sparkling snowflakes, plus glitter looks for the grown-ups.',
      'December fills up fast, so message us early with your date.',
    ],
    includes: [
      { title: 'Festive menu', text: 'Reindeer, elves, snowflakes, Christmas puddings, Grinches and more.' },
      { title: 'Glitter for adults', text: 'Gold, silver and snowflake glitter looks for staff and family parties.' },
      { title: 'Quick designs', text: 'Express options for busy grottos and Christmas fairs.' },
    ],
    goodFor: ['Christmas parties', 'Santa’s grottos', 'School Christmas fairs', 'Staff Christmas parties', 'Christmas markets'],
    faqs: [
      { q: 'When should I book for Christmas?', a: 'As early as you can. December weekends and the last school week before the holidays book up first.' },
      { q: 'Do you do Christmas staff parties?', a: 'Yes. Glitter looks and festive face art work really well for adults at staff parties.' },
    ],
    gallery: ['seasonal', 'kids'],
    waText: "Hi Simona! I'd like a quote for a Christmas event.\nDate: \nArea / venue: \nNumber of guests: ",
  },
];

export const getOccasion = (slug: string) => occasions.find((o) => o.slug === slug);
