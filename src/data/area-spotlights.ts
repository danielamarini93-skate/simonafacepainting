// Extra, area-specific content for the commercially important area pages.
// Each entry is written for that place only: what people book there, the kind of
// venues, and the practical questions organisers there ask. No copy-paste.

export interface Spotlight {
  metaTitle: string;        // ≤ 60 chars
  metaDescription: string;
  h1: string;
  heading: string;          // H2 of the main section
  paras: string[];
  venues: string[];         // kinds of venues we work at in this area
  bookings: string[];       // occasion / service paths, most relevant first
  faqs: { q: string; a: string }[];
}

export const spotlights: Record<string, Spotlight> = {
  'central-london': {
    metaTitle: 'Face Painter Central London | Launches, Parties & Glitter',
    metaDescription: 'Face painting and luxury glitter bars for launches, in-store events, staff parties and private celebrations in Central London. £10m insured, DBS checked.',
    h1: 'Face Painter in Central London',
    heading: 'Launches, store events and staff parties in the heart of London',
    paras: [
      'In Central London we bring our luxury glitter bar and face art to product launches on the Southbank and in Soho, in-store events in Covent Garden and around Oxford Street, and staff parties and summer socials for teams in Holborn, Fitzrovia and King’s Cross.',
      'Central venues come with their own rules: loading bays, arrival windows, security sign-in and not much floor space. Our smaller set-ups need just a table and two chairs, the glitter bar can be styled on a single table or counter, and we send our £10 million Public Liability Insurance and DBS details to your venue before the day.',
      'Private clients book us too: birthdays and family parties in Marylebone and Bloomsbury, and outdoor celebrations near Regent’s Park and Coram’s Fields.',
    ],
    venues: ['Hotels and private members’ clubs', 'Rooftop bars and restaurants', 'Flagship stores and pop-ups', 'Agency and office spaces', 'Riverside event venues', 'Museums and galleries'],
    bookings: ['/corporate-brand-entertainment/', '/brand-activation-glitter-bar/', '/product-launch-entertainment/', '/luxury-glitter-bar/', '/store-event-face-painting/', '/corporate-christmas-party-entertainment/'],
    faqs: [
      { q: 'Can you work in a small space at a Central London venue?', a: 'Yes. For smaller set-ups we only need a table and two chairs, and a [glitter bar](/services/glitter-bar-kids-adults/) can be styled on one table or a bar counter. [Tell us](/contact/) about the space and we’ll plan around it.' },
      { q: 'Can you arrive early to get through venue security?', a: 'Yes. We usually arrive about 15 minutes before the start to prepare. If your venue needs us earlier for sign-in or loading, just tell us; if it’s more than an hour before the event starts, a standby fee may apply.' },
    ],
  },

  'city-of-london': {
    metaTitle: 'Face Painter City of London | Corporate Glitter Bar Hire',
    metaDescription: 'Corporate glitter bars and face painting for office parties, client receptions, Pride and family days in the City of London. £10m insured, DBS checked.',
    h1: 'Face Painter & Glitter Bar in the City of London',
    heading: 'Glitter bars and face art for City firms',
    paras: [
      'The Square Mile runs on client receptions, team socials and summer parties. We bring our corporate glitter bar to drinks receptions, office parties and wellbeing days around Bank, Liverpool Street and Moorgate, and face painting to family days and charity events when staff bring their children.',
      'City offices often need paperwork before a supplier gets past reception: insurance, a risk assessment, sometimes an approved-supplier form. We hold £10 million Public Liability Insurance, every artist on our team is DBS checked, and we send what your facilities or events team asks for ahead of the day.',
      'Glitter colours can follow your brand or the season: gold and silver for December parties, rainbow looks for Pride in June and bright festival colours for summer socials on a rooftop terrace.',
    ],
    venues: ['Offices and atriums', 'Livery halls', 'Rooftop terraces', 'Hotels and event spaces', 'Bars and restaurants', 'Barbican-area family events'],
    bookings: ['/corporate-glitter-bar/', '/corporate-christmas-party-entertainment/', '/pride-glitter-face-paint/', '/corporate-summer-party-entertainment/', '/family-fun-day-face-painting/', '/corporate-event-face-painting/'],
    faqs: [
      { q: 'Can you send documents for our approved-supplier process?', a: 'Yes. Our insurance documents and relevant certificates are available on request, including our £10 million [Public Liability Insurance](/insurance-dbs-safety/) and DBS checks for every artist.' },
      { q: 'Do you work evening receptions and after-work parties?', a: 'Yes. Evening bookings are common in the City. [Send us](/contact/) the start time, venue and guest numbers and we’ll confirm availability.' },
    ],
  },

  'canary-wharf': {
    metaTitle: 'Face Painter Canary Wharf | Corporate Family Days & Events',
    metaDescription: 'Face painting and glitter bars for corporate family days, staff parties, Pride and Christmas events in Canary Wharf. Several artists for big events.',
    h1: 'Face Painter in Canary Wharf',
    heading: 'Family days and staff events for big Canary Wharf teams',
    paras: [
      'Canary Wharf is home to large employers with full event calendars: summer parties, family days, wellbeing weeks, Pride celebrations and Christmas parties. Bigger guest lists need more than one artist, so we bring a team sized to your numbers to keep queues short.',
      'Family days here usually mix adults and children: face painting for the kids and a glitter bar for the grown-ups. We plan how many artists you need from your expected guests, using around 10 detailed or 15 quick designs per artist per hour as an estimate.',
      'Many events take place inside office towers or on private estate land with their own security and contractor rules. Tell us the building and we’ll send our insurance and DBS details in advance and arrive with time to sign in.',
    ],
    venues: ['Office towers and atriums', 'Staff restaurants and terraces', 'Outdoor estate spaces', 'Hotels and event venues', 'Waterside bars and restaurants', 'Shopping malls'],
    bookings: ['/family-fun-day-face-painting/', '/corporate-event-face-painting/', '/corporate-summer-party-entertainment/', '/corporate-christmas-party-entertainment/', '/pride-glitter-face-paint/', '/corporate-glitter-bar/'],
    faqs: [
      { q: 'How many artists do we need for a family day?', a: 'As a guide, one artist does around 10 detailed or 15 quick designs per hour. [Tell us](/contact/) how many guests you expect and how long the event runs, and we’ll recommend the right [number of artists](/pricing/).' },
      { q: 'Can you work outdoors at a summer event?', a: 'Yes, as long as there’s a covered, weather-protected area for each station. If conditions become unsafe we may pause until it’s safe to continue.' },
    ],
  },

  westminster: {
    metaTitle: 'Face Painter Westminster | Store Events, Parties & Glitter',
    metaDescription: 'Face painting and glitter for in-store events, launches and staff parties in the West End, plus family parties in Marylebone and St John’s Wood.',
    h1: 'Face Painter in Westminster',
    heading: 'From West End stores to Marylebone birthdays',
    paras: [
      'Westminster covers London’s busiest shopping and office streets. We bring face art and glitter to in-store events and launches around Oxford Street, Regent Street, Bond Street and Covent Garden, and to staff parties and client events in Mayfair, St James’s and Victoria.',
      'Retail events need looks that are quick, photogenic and on-brand. We create a small menu of designs in your brand colours so artists keep a steady pace while customers queue, shop and share their photos.',
      'We also paint at family events across the borough: birthday parties in Marylebone, St John’s Wood and Pimlico, and garden parties near Regent’s Park and Hyde Park.',
    ],
    venues: ['Flagship stores and shopping streets', 'Hotels and private members’ clubs', 'Offices in Mayfair, Victoria and St James’s', 'Restaurants and bars in Soho', 'Private homes and garden squares', 'Schools and community halls'],
    bookings: ['/store-event-face-painting/', '/brand-activation-glitter-bar/', '/product-launch-entertainment/', '/luxury-glitter-bar/', '/birthday-party-face-painter-london/', '/corporate-christmas-party-entertainment/'],
    faqs: [
      { q: 'Can you match designs to our brand for an in-store event?', a: 'Yes. We create a short menu of designs in [your brand](/brand-activation-glitter-bar/) colours, and can include logos or campaign motifs, so every guest leaves wearing your brand.' },
      { q: 'Do you paint at private parties at home in Westminster?', a: 'Yes. For smaller set-ups at home we just need a table, two chairs and good light.' },
    ],
  },

  'kensington-and-chelsea': {
    metaTitle: 'Face Painter Kensington & Chelsea | Luxury Glitter Bar',
    metaDescription: 'Elegant face painting and a luxury glitter bar for private parties, christenings and garden parties in Chelsea, Kensington, Notting Hill and Knightsbridge.',
    h1: 'Face Painter in Kensington & Chelsea',
    heading: 'Luxury parties and elegant face art',
    paras: [
      'For private parties in Kensington and Chelsea we offer face art suited to a more elegant celebration: delicate designs for children’s birthdays in Chelsea and Notting Hill, christenings and garden parties, and a luxury glitter bar with gems and fine glitter for the adults.',
      'The luxury glitter bar is styled to your event: colour palette, gems and table styling chosen to fit the decor, whether it’s a townhouse dining room, a garden marquee or a private room in a Knightsbridge or South Kensington hotel.',
      'We also bring face painting to school fairs and summer fêtes near Holland Park and Kensington Gardens, and glitter and face art to boutique and brand events on the King’s Road and in Knightsbridge.',
    ],
    venues: ['Private homes and townhouses', 'Garden parties and marquees', 'Hotels and private dining rooms', 'Boutiques on the King’s Road', 'Schools and summer fairs', 'Museum and gallery events'],
    bookings: ['/luxury-glitter-bar/', '/birthday-party-face-painter-london/', '/private-party-face-painting/', '/wedding-face-painting/', '/school-fair-face-painting/', '/store-event-face-painting/'],
    faqs: [
      { q: 'Can the glitter bar match our party’s colour scheme?', a: 'Yes. [Tell us](/contact/) your colours or theme and we’ll choose glitters, gems and styling to match.' },
      { q: 'Do you paint at small, intimate parties?', a: 'Yes. Bookings start from one hour, which suits a small birthday or family celebration.' },
    ],
  },

  southwark: {
    metaTitle: 'Face Painter Southwark | London Bridge Events & Parties',
    metaDescription: 'Glitter bars and face painting for office events at London Bridge and Bankside, brand pop-ups by the river and family parties in Dulwich and Peckham.',
    h1: 'Face Painter in Southwark',
    heading: 'From London Bridge offices to Dulwich birthdays',
    paras: [
      'Southwark mixes the office district around London Bridge and More London, riverside venues on Bankside and some of London’s busiest food markets. We bring glitter bars to staff parties and client events here, and face art to brand pop-ups along the river.',
      'It’s also a big family borough: birthday parties in Dulwich, Peckham and Camberwell, and summer fun days in Burgess Park and Southwark Park, where a covered spot or gazebo keeps the paint station going whatever the weather.',
    ],
    venues: ['Offices around London Bridge', 'Riverside venues on Bankside', 'Markets and pop-ups', 'Bars and restaurants', 'Homes and community halls', 'Parks and schools'],
    bookings: ['/corporate-event-face-painting/', '/brand-activation-glitter-bar/', '/corporate-summer-party-entertainment/', '/birthday-party-face-painter-london/', '/school-fair-face-painting/', '/services/glitter-bar-kids-adults/'],
    faqs: [
      { q: 'Can you work at a market or pop-up stall?', a: 'Yes, as long as there’s a covered, sheltered area with good light. [Tell us](/contact/) about the space and we’ll plan the set-up.' },
    ],
  },

  camden: {
    metaTitle: 'Face Painter Camden | King’s Cross Events & Family Parties',
    metaDescription: 'Corporate glitter bars and face painting for King’s Cross offices, festival-style events in Camden Town and family parties in Hampstead and Kentish Town.',
    h1: 'Face Painter in Camden',
    heading: 'King’s Cross offices, Camden Town energy and Hampstead parties',
    paras: [
      'King’s Cross is one of London’s biggest office districts, with large employers, public squares and modern event spaces. We bring corporate glitter bars and face art to staff parties, family days and summer events there and around Euston.',
      'Camden Town suits bold, festival-style glitter, so it works well at music events, markets and late-night parties. Further north, families in Hampstead, Belsize Park, Primrose Hill and Kentish Town book us for birthdays and garden parties.',
    ],
    venues: ['Offices and event spaces in King’s Cross', 'Music venues and bars', 'Markets', 'Private homes and gardens', 'Schools and community halls', 'Parks and heathland events'],
    bookings: ['/corporate-event-face-painting/', '/festival-glitter-bar/', '/family-fun-day-face-painting/', '/corporate-glitter-bar/', '/birthday-party-face-painter-london/', '/teen-party-glitter-bar/'],
    faqs: [
      { q: 'Do you do festival-style glitter for adults?', a: 'Yes. Our [glitter bar](/services/glitter-bar-kids-adults/) does bold [festival](/festival-glitter-bar/) looks with cosmetic-grade, [biodegradable glitter](/insurance-dbs-safety/) and gems, applied in a few minutes per guest.' },
    ],
  },
  brentwood: {
    metaTitle: 'Face Painters Brentwood | Parties, Glitter & Events',
    metaDescription: 'Face painters and glitter bar hire in Brentwood, Shenfield, Hutton and Ingatestone for birthdays, school fairs, hen parties and events. From £130, DBS checked.',
    h1: 'Face Painters in Brentwood',
    heading: 'Birthday parties, glitter nights and school fairs in Brentwood',
    paras: [
      'We bring professional face painting, glitter tattoos and our glitter bar to Brentwood and the villages around it: Shenfield, Hutton, Ingatestone, Warley, Pilgrims Hatch and Doddinghurst. Families book us for children’s birthday parties at home or in village and church halls, and schools and PTAs book us for summer fairs and Christmas fairs.',
      'For adults, the glitter bar is a favourite for birthdays, hen parties and nights out in Brentwood: face gems, rhinestones and biodegradable, cosmetic-grade glitter applied in a few minutes per guest. We also paint at garden parties and outdoor events near Weald and Thorndon Country Parks.',
      'Brentwood is just outside London, so a small travel fee may apply for some locations; we include it in your quote so there are no surprises.',
    ],
    venues: ['Private homes and gardens', 'Village and church halls', 'Schools and PTA fairs', 'Restaurants and bars', 'Country park events', 'Sports and social clubs'],
    bookings: ['/birthday-party-face-painter-london/', '/hen-party-glitter-bar/', '/school-fair-face-painting/', '/luxury-glitter-bar/', '/adult-face-painting-london/', '/christmas-face-painting-london/'],
    faqs: [
      { q: 'Do you do glitter for hen parties and nights out in Brentwood?', a: 'Yes. Our [hen party glitter bar](/hen-party-glitter-bar/) comes to your home, venue or restaurant in Brentwood, with face gems, rhinestones and biodegradable glitter for every guest.' },
      { q: 'Can you come to a school fair in Shenfield or Hutton?', a: 'Yes. For [school fairs](/school-fair-face-painting/) we can do quick designs of about 2 minutes to keep queues moving, and bring more than one artist for busy events.' },
    ],
  },
  chelmsford: {
    metaTitle: 'Face Painters Chelmsford | Parties, Festivals & Glitter',
    metaDescription: 'Face painters and glitter bar hire in Chelmsford, Great Baddow, Springfield and Writtle for birthdays, summer fairs, festivals and corporate events. DBS checked.',
    h1: 'Face Painters in Chelmsford',
    heading: 'Birthdays, summer fairs and festival glitter in Chelmsford',
    paras: [
      'We bring face painting, glitter tattoos and our glitter bar to Chelmsford and the surrounding villages, including Great Baddow, Springfield, Writtle, Broomfield, Chelmer Village, Danbury and Galleywood. Families book us for children’s birthday parties at home or in community halls, and schools and community groups book us for summer and Christmas fairs.',
      'In summer, our festival glitter and face gems suit outdoor events and fun days in places like Hylands Park, Central Park and Admirals Park. We can bring several artists for busy events, and our insurance and DBS details are ready for organisers.',
      'Chelmsford is outside London, so a small travel fee may apply; we include it in your quote.',
    ],
    venues: ['Private homes and gardens', 'Community and village halls', 'Schools and PTA fairs', 'Parks and outdoor events', 'Offices and business parks', 'Restaurants and bars'],
    bookings: ['/birthday-party-face-painter-london/', '/festival-glitter-bar/', '/school-fair-face-painting/', '/family-fun-day-face-painting/', '/corporate-event-face-painting/', '/adult-face-painting-london/'],
    faqs: [
      { q: 'Can you paint at an outdoor summer event in Chelmsford?', a: 'Yes. We work at [festivals](/festival-glitter-bar/) and [family fun days](/family-fun-day-face-painting/) outdoors. Please plan a shaded or covered spot, or ask us to bring a gazebo.' },
      { q: 'How many children can you paint at a Chelmsford school fair?', a: 'Around 10 detailed designs or up to 15 quick designs [per artist, per hour](/pricing/). For bigger [school fairs](/school-fair-face-painting/) we can bring more artists.' },
    ],
  },
  surrey: {
    metaTitle: 'Face Painter Surrey | Weddings, Hen Parties & Glitter',
    metaDescription: 'Face painting and glitter bars across Surrey: weddings, hen parties, garden parties and corporate family days in Guildford, Woking, Epsom, Esher and Weybridge.',
    h1: 'Face Painter in Surrey',
    heading: 'Weddings, hen parties and garden parties across Surrey',
    paras: [
      'We bring face painting, glitter tattoos and our glitter bar across Surrey, from Weybridge, Esher, Cobham and Walton-on-Thames to Guildford, Woking, Epsom, Reigate and Dorking. Garden parties, weddings and children’s birthdays at home are popular bookings, along with corporate family days.',
      'For adults, our [hen party glitter bar](/hen-party-glitter-bar/) and [adult face painting](/adult-face-painting-london/) bring face gems, rhinestones, florals and festival looks to hen dos, birthdays and summer parties, at your home, venue or Airbnb.',
      'Surrey is outside London, so a small travel fee may apply for some locations; we include it in your quote.',
    ],
    venues: ['Private homes and gardens', 'Wedding venues and marquees', 'Hotels and Airbnbs', 'Village halls and schools', 'Golf and country clubs', 'Corporate campuses'],
    bookings: ['/hen-party-glitter-bar/', '/wedding-face-painting/', '/adult-face-painting-london/', '/birthday-party-face-painter-london/', '/festival-glitter-bar/', '/family-fun-day-face-painting/'],
    faqs: [
      { q: 'Do you do hen party glitter in Surrey?', a: 'Yes. Our [hen party glitter bar](/hen-party-glitter-bar/) comes to homes, venues and Airbnbs across Surrey, with face gems, rhinestones and biodegradable, cosmetic-grade glitter.' },
    ],
  },
};
