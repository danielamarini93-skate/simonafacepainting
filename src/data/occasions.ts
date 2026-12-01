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
  brands?: boolean;        // show the 'Trusted by' client logos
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
      { q: 'How much does corporate face painting cost?', a: 'Corporate bookings start from £160. Larger events with several artists are quoted per event. Message us with your date, venue and guest numbers.' },
      { q: 'Can you match our brand colours or theme?', a: 'Yes. We can create a small menu of designs in your brand colours or around your campaign theme.' },
      { q: 'Can you provide paperwork for our venue?', a: 'Yes. We hold Public Liability Insurance and DBS checks, and can share the details your venue or events team needs when you book.' },
    ],
    gallery: ['corporate', 'adults', 'glitter-bar'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for a corporate event.\nCompany / venue: \nDate: \nNumber of guests: ",
  },
  {
    slug: 'brand-activation-glitter-bar',
    name: 'Brand activations',
    title: 'Glitter Bar & Face Art for Brand Activations',
    metaTitle: 'Brand Activation Glitter Bar London | Product Launches',
    metaDescription: 'A glitter bar or face art station for brand activations, product launches, pop-ups and PR events in London. Brand-matched looks guests share. Trusted by Pret & LinkedIn.',
    lead: 'A queue-worthy, photo-ready station in your brand colours.',
    heroImage: 'glitter-bar-140c1e90.jpg',
    intro: [
      'A glitter bar turns a brand activation into something people line up for and post about. Guests sit down, choose a look and leave with your colours on their cheekbones and a photo for their stories.',
      'We design a short menu of looks around your palette, logo shapes or campaign, and bring a tidy, professional station that fits in with your stand, pop-up or launch.',
    ],
    includes: [
      { title: 'Brand-matched glitter', text: 'Your colours in biodegradable, cosmetic-grade glitter, gems and fine-line face art.' },
      { title: 'Built for content', text: 'Looks designed to photograph beautifully, so guests share them with your hashtag.' },
      { title: 'Fast & scalable', text: 'Quick looks keep the queue moving; add artists for bigger footfall.' },
    ],
    goodFor: ['Product launches', 'Pop-up shops', 'PR & influencer events', 'Sampling days', 'Festival brand tents', 'Trade shows'],
    faqs: [
      { q: 'Can you match our brand colours?', a: 'Yes. Send us your brand palette or campaign visuals and we’ll put together a small menu of looks to match.' },
      { q: 'How many guests can you do per hour?', a: 'Around 12–20 quick glitter looks per artist per hour, depending on the design. We can bring several artists for busy activations.' },
      { q: 'Is the glitter safe and eco-friendly?', a: 'We use cosmetic-grade, biodegradable glitter and professional skin-safe products, and we’re fully insured.' },
    ],
    gallery: ['glitter-bar', 'adults', 'corporate'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for a brand activation.\nBrand / agency: \nDate & venue: \nExpected footfall: ",
  },
  {
    slug: 'store-event-face-painting',
    name: 'Store & shopping centre events',
    title: 'Face Painting & Glitter for Store and Shopping Centre Events',
    metaTitle: 'In-Store Event Face Painting London | Shopping Centres',
    metaDescription: 'Face painting and glitter tattoos for store openings, in-store events and shopping centre family days in London and the South East. Trusted by Decathlon & Pret.',
    lead: 'Bring families in and keep them in store for longer.',
    heroImage: 'corporate-ae1a6494.jpg',
    intro: [
      'Free face painting is one of the easiest ways to bring families through the door. Children queue, parents browse, and everyone leaves happy with something to remember you by.',
      'We’ve painted at in-store events for brands like Decathlon and Pret A Manger, and we work quickly and tidily in busy retail spaces.',
    ],
    includes: [
      { title: 'Express designs', text: 'Quick, colourful designs and glitter tattoos for steady footfall all day.' },
      { title: 'Themed to your event', text: 'Seasonal, sporty or brand-themed menus to match your promotion.' },
      { title: 'Neat & insured', text: 'A compact, professional station with Public Liability Insurance and DBS checks.' },
    ],
    goodFor: ['Store openings', 'Shopping centre family days', 'School holiday events', 'Seasonal promotions', 'Restaurant family days'],
    faqs: [
      { q: 'How much space do you need?', a: 'Just a small table and two chairs per artist, ideally near good light and a power socket if it’s dark.' },
      { q: 'Can you stay all day?', a: 'Yes. Full-day bookings are popular for shopping centres; we’ll plan short breaks around your busiest times.' },
      { q: 'Can we offer it free to customers?', a: 'Yes. Most stores pay a fixed fee so it’s free for families. We’re also happy to work pay-per-face.' },
    ],
    gallery: ['corporate', 'kids', 'glitter-tattoos'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for an in-store event.\nStore / centre: \nDate: \nHours: ",
  },
  {
    slug: 'family-fun-day-face-painting',
    name: 'Company family fun days',
    title: 'Face Painting for Company Family Fun Days',
    metaTitle: 'Family Fun Day Face Painting | Corporate Events London',
    metaDescription: 'Face painting, glitter tattoos and glitter bars for company family fun days, summer parties and community events across London, Surrey and Essex.',
    lead: 'The stall every child (and plenty of grown-ups) heads for first.',
    heroImage: 'corporate-6a82526a.jpg',
    intro: [
      'At a family fun day the face painting queue is always the longest. We bring enough artists, fast designs and glitter tattoos so children get painted without long waits.',
      'Grown-ups love the glitter bar too, so the whole team gets involved, not just the kids.',
    ],
    includes: [
      { title: 'Several artists', text: 'Scale from one artist to a team, so queues keep moving all afternoon.' },
      { title: 'Something for everyone', text: 'Face painting for kids, glitter tattoos for speed and a glitter bar for adults.' },
      { title: 'Outdoor-ready', text: 'We can bring a gazebo, tables and chairs for fields, parks and car parks.' },
    ],
    goodFor: ['Company summer parties', 'Family fun days', 'Sports days', 'Community festivals', 'Open days'],
    faqs: [
      { q: 'How many artists do we need?', a: 'Each artist paints about 10–15 children an hour. Tell us your expected numbers and we’ll recommend the right team.' },
      { q: 'Can you work outdoors?', a: 'Yes, as long as there’s a covered area. We can bring a gazebo if you ask in advance.' },
      { q: 'How much does it cost?', a: 'Corporate bookings start from £160. Bigger events with several artists are quoted per event.' },
    ],
    gallery: ['corporate', 'kids', 'glitter-tattoos'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for a family fun day.\nCompany: \nDate & venue: \nExpected number of children: ",
  },
  {
    slug: 'football-face-painting',
    name: 'Football & sports teams',
    title: 'Football Face Paint & Sports Team Face Painting',
    metaTitle: 'Football Face Paint London | Sports Clubs & Match Days',
    metaDescription: 'Football face paint and glitter for football clubs, sports teams, match days, fan zones and family days in London. Club colours, crests and England flags by a professional face painter.',
    lead: 'Club colours, flags and crests for match days and fan zones.',
    heroImage: 'corporate-69f1e2d9.jpg',
    intro: [
      'Simona works with football clubs and sports teams across London, painting fans on match days, at fan zones, club open days and community events. Club colours, flags, crests and cheek stripes go on fast, so the queue keeps moving before kick-off.',
      'We paint England flags and team colours for big tournaments, glitter looks in club colours for women’s and girls’ football, and face painting for players’ family days and end-of-season parties.',
    ],
    includes: [
      { title: 'Club colours & crests', text: 'Cheek flags, stripes, crests and badges in your team’s colours, painted in a minute or two.' },
      { title: 'Built for match days', text: 'Several artists, express designs and glitter tattoos for big crowds and fan zones.' },
      { title: 'Professional & insured', text: 'Public Liability Insurance and DBS checks, with the paperwork your club or stadium needs.' },
    ],
    goodFor: ['Match days & fan zones', 'Club open days', 'Women’s & girls’ football', 'Community & foundation events', 'Tournament watch parties', 'End-of-season parties', 'Sports days'],
    faqs: [
      { q: 'How quickly can you paint fans before a match?', a: 'Simple flags and cheek designs take 1–2 minutes each, so queues move quickly. For big crowds we bring several artists.' },
      { q: 'Can you paint our club crest?', a: 'Yes. Send us your crest and colours before the event and we’ll create a simple, fast version to paint.' },
      { q: 'Do you work with clubs and foundations?', a: 'Yes, we work with football clubs and sports teams in London, from first-team match days to community and foundation events.' },
    ],
    gallery: ['corporate', 'kids', 'glitter-tattoos'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for a football / sports event.\nClub / team: \nDate & venue: \nExpected number of fans: ",
  },
  {
    slug: 'festival-glitter-bar',
    name: 'Festivals',
    title: 'Festival Face Painter & Glitter Bar',
    metaTitle: 'Festival Face Painter & Glitter Bar Hire | London',
    metaDescription: 'Festival glitter bar and face painting for music festivals, food festivals, summer fairs and outdoor events. Eco glitter, gems and pay-per-face options.',
    lead: 'Eco glitter, gems and bold face art for festival crowds.',
    heroImage: 'glitter-bar-1674ebcb.jpg',
    intro: [
      'Glitter is part of the festival uniform. Our glitter bar gives guests chunky biodegradable glitter, gems and bold looks, and our face painters keep the little ones happy too.',
      'We can work for a fixed fee or pay-per-face, and we bring a gazebo and everything we need to run a busy outdoor stall.',
    ],
    includes: [
      { title: 'Eco glitter', text: 'Biodegradable, cosmetic-grade glitter, so the sparkle doesn’t cost the earth.' },
      { title: 'Pay-per-face option', text: 'Run as a paid stall for festival-goers, arranged in advance with the organiser.' },
      { title: 'All ages', text: 'Glitter looks for adults and teens, face painting and glitter tattoos for kids.' },
    ],
    goodFor: ['Music festivals', 'Food & drink festivals', 'Summer fairs', 'Pride events', 'Carnivals'],
    faqs: [
      { q: 'Can you run a paid stall at our festival?', a: 'Yes. We can run pay-per-face or charge per look, or work for a fixed fee from the organiser.' },
      { q: 'Do you bring your own gazebo?', a: 'Yes, we can bring a gazebo, tables, chairs and lighting if requested in advance.' },
      { q: 'Is your glitter biodegradable?', a: 'Yes. We use eco-friendly, cosmetic-grade biodegradable glitter.' },
    ],
    gallery: ['glitter-bar', 'adults'],
    waText: "Hi Simona! I'd like a quote for a festival.\nFestival: \nDates: \nExpected attendance: ",
  },
  {
    slug: 'hen-party-glitter-bar',
    name: 'Hen parties',
    title: 'Hen Party Glitter Bar & Face Art',
    metaTitle: 'Hen Party Glitter Bar | London, Surrey & Essex',
    metaDescription: 'A glitter bar for hen parties, birthdays and nights out: glitter, gems and pearls applied at your home, venue or Airbnb in London, Surrey and Essex.',
    lead: 'Glitter, gems and pearls before the party starts.',
    heroImage: 'glitter-bar-642f25d3.jpg',
    intro: [
      'Start the hen do with a glitter bar. We come to your home, venue or Airbnb and give every guest a glitter look, from a subtle sparkle on the cheekbones to full festival glam.',
      'We can match the bride’s colour theme, add a special look for the bride-to-be and make sure everyone is photo-ready before you head out.',
    ],
    includes: [
      { title: 'A look for everyone', text: 'Subtle shimmer to full glam, chosen by each guest.' },
      { title: 'Bride-to-be special', text: 'A standout look with pearls and gems for the guest of honour.' },
      { title: 'We come to you', text: 'Homes, Airbnbs, bars and venues across London, Surrey and Essex.' },
    ],
    goodFor: ['Hen parties', 'Birthdays & milestone parties', 'Nights out', 'Baby showers', 'Festival pre-parties'],
    faqs: [
      { q: 'How long does it take?', a: 'Most glitter looks take 3–5 minutes per guest, so a group of 10 is ready in under an hour.' },
      { q: 'Can you come to our Airbnb?', a: 'Yes. We come to homes, Airbnbs, bars and venues. Just send us the address and time.' },
      { q: 'How much does it cost?', a: 'Private bookings start from £130. Tell us your group size and we’ll send a quote.' },
    ],
    gallery: ['glitter-bar', 'adults'],
    waText: "Hi Simona! I'd like a glitter bar for a hen party.\nDate: \nArea / venue: \nNumber of guests: ",
  },
  {
    slug: 'teen-party-glitter-bar',
    name: 'Teen parties',
    title: 'Glitter Bar for Teen Parties & Sweet 16s',
    metaTitle: 'Teen Party Glitter Bar | Sweet 16 & Birthday Parties',
    metaDescription: 'A glitter bar for teen birthdays, sweet 16s, prom pre-parties and sleepovers in London, Surrey and Essex. Eco glitter, gems and festival looks, from £130.',
    lead: 'The party activity teenagers actually want.',
    heroImage: 'glitter-bar-68a94f7c.jpg',
    intro: [
      'Too old for face painting, perfect for glitter. A glitter bar gives teens festival-style looks with glitter, gems and pearls, and plenty of photos for their friends.',
      'Our friendly artists help each guest pick a look they love, from subtle shimmer to bold rainbow glitter in their hair.',
    ],
    includes: [
      { title: 'Festival looks', text: 'Glitter cheekbones, gem lines, glitter roots and braids.' },
      { title: 'Eco & skin-safe', text: 'Cosmetic-grade biodegradable glitter and professional products.' },
      { title: 'Ages 7 and up', text: 'Our glitter bar is suitable for children aged 7+, teens and adults.' },
    ],
    goodFor: ['Sweet 16s', 'Teen birthdays', 'Sleepovers', 'Prom pre-parties', 'Bat & bar mitzvahs'],
    faqs: [
      { q: 'What age is the glitter bar for?', a: 'Our glitter bar is for ages 7 and up, and teens love it.' },
      { q: 'Can you put glitter in hair?', a: 'Yes, glitter roots and braids are some of our most popular looks.' },
      { q: 'How much does it cost?', a: 'Private parties start from £130. Message us with your date and number of guests.' },
    ],
    gallery: ['glitter-bar'],
    waText: "Hi Simona! I'd like a glitter bar for a teen party.\nDate: \nArea / venue: \nNumber of guests: ",
  },
  {
    slug: 'wedding-face-painting',
    name: 'Weddings',
    title: 'Wedding Face Painting & Glitter Bar in London',
    metaTitle: 'Wedding Face Painting & Glitter Bar | London',
    metaDescription: 'Elegant face art and a glitter bar for wedding guests of all ages in London and the surrounding areas. Tailored quotes, DBS checked & insured.',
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
      { q: 'How much does wedding face painting cost?', a: 'Every wedding is different, so we tailor a quote to your timings and guest numbers. Send us your date and venue.' },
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
    slug: 'easter-face-painting',
    name: 'Easter',
    title: 'Easter Face Painting & Glitter in London',
    metaTitle: 'Easter Face Painting London | Egg Hunts & Spring Events',
    metaDescription: 'Easter face painting and glitter tattoos for egg hunts, spring fairs, shopping centres and family parties in London, Surrey and Essex. Bunnies, chicks, flowers and butterflies.',
    lead: 'Bunnies, chicks, flower crowns and spring butterflies.',
    heroImage: 'kids-9f26ee8a.jpg',
    intro: [
      'Easter is the start of the busy season for face painting. We paint bunnies, chicks, lambs, flower crowns and pastel butterflies for egg hunts, spring fairs, cafés and family parties.',
      'For busy Easter events we offer quick cheek designs and glitter tattoos, so every child gets something before the egg hunt starts.',
    ],
    includes: [
      { title: 'Spring menu', text: 'Bunnies, chicks, flower crowns, butterflies and Easter eggs in soft pastels.' },
      { title: 'Quick designs', text: 'Cheek art and glitter tattoos for egg hunts and busy holiday events.' },
      { title: 'Holiday events', text: 'Perfect for shopping centres, garden centres and cafés running Easter activities.' },
    ],
    goodFor: ['Easter egg hunts', 'Spring fairs', 'Garden centre events', 'Shopping centre holiday events', 'Easter family parties'],
    faqs: [
      { q: 'When should I book for Easter?', a: 'Easter weekend and the school holidays book up early, so message us as soon as you have a date.' },
      { q: 'Can you work at a garden centre or shop?', a: 'Yes. We work at garden centres, cafés and shopping centres, often for the whole day.' },
    ],
    gallery: ['kids', 'glitter-tattoos'],
    waText: "Hi Simona! I'd like a quote for an Easter event.\nDate: \nVenue / area: \nNumber of children: ",
  },
  {
    slug: 'pride-glitter-face-paint',
    name: 'Pride',
    title: 'Pride Glitter & Rainbow Face Paint',
    metaTitle: 'Pride Glitter & Rainbow Face Paint | London Events',
    metaDescription: 'Rainbow face paint and a Pride glitter bar for Pride events, company Pride celebrations, bars and festivals in London. Eco glitter, gems and bold rainbow looks.',
    lead: 'Rainbow looks, gems and eco glitter for Pride.',
    heroImage: 'adults-78a94b70.jpg',
    intro: [
      'Celebrate Pride with rainbow face art, flag designs and a glitter bar. We bring bold rainbow eyes, cheek flags and gem looks for adults, and colourful designs for families.',
      'Companies book us for staff Pride celebrations and office parties, and bars and venues for Pride weekend events.',
    ],
    includes: [
      { title: 'Rainbow face art', text: 'Rainbow eyes, cheek flags and hearts in any Pride flag colours.' },
      { title: 'Glitter bar', text: 'Biodegradable glitter and gems for show-stopping looks.' },
      { title: 'For companies', text: 'Staff Pride celebrations and brand events, matched to your campaign.' },
    ],
    goodFor: ['Pride events', 'Company Pride celebrations', 'Bars & venues', 'Festivals', 'Community events'],
    faqs: [
      { q: 'Can you paint all the Pride flags?', a: 'Yes. Tell us which flags and colours you’d like and we’ll include them on the menu.' },
      { q: 'Do you work at office Pride events?', a: 'Yes, corporate bookings start from £160 and we can bring several artists.' },
    ],
    gallery: ['adults', 'glitter-bar', 'glitter-tattoos'],
    brands: true,
    waText: "Hi Simona! I'd like a quote for a Pride event.\nDate: \nVenue / company: \nNumber of guests: ",
  },
  {
    slug: 'baby-shower-glitter-bar',
    name: 'Baby showers',
    title: 'Baby Shower Glitter Bar & Pamper Station',
    metaTitle: 'Baby Shower Glitter Bar | Baby Shower Ideas London',
    metaDescription: 'A glitter bar for baby showers: gentle glitter looks, gems and pearls for the mum-to-be and guests, at home or at your venue in London, Surrey and Essex.',
    lead: 'A pretty, relaxed activity for the mum-to-be and her guests.',
    heroImage: 'adults-389e1af9.jpg',
    intro: [
      'Looking for baby shower ideas? A glitter bar gives guests something fun to do while you chat: soft glitter looks, pearls and gems in your shower colours, and lovely photos.',
      'We use gentle, cosmetic-grade products and can create a special look for the mum-to-be.',
    ],
    includes: [
      { title: 'Matched to your colours', text: 'Pink, blue, neutral or gender-reveal looks to suit your theme.' },
      { title: 'Mum-to-be special', text: 'A delicate pearl and gem look for the guest of honour.' },
      { title: 'We come to you', text: 'Homes, restaurants and venues across London, Surrey and Essex.' },
    ],
    goodFor: ['Baby showers', 'Gender reveals', 'Christenings', 'Birthday brunches', 'Bridal showers'],
    faqs: [
      { q: 'Is it suitable during pregnancy?', a: 'We use professional cosmetic-grade products applied to the skin only. If you have any concerns, check with your midwife first.' },
      { q: 'How much does it cost?', a: 'Private bookings start from £130. Tell us your guest numbers for a quote.' },
    ],
    gallery: ['glitter-bar', 'adults'],
    waText: "Hi Simona! I'd like a glitter bar for a baby shower.\nDate: \nArea / venue: \nNumber of guests: ",
  },
  {
    slug: 'eid-diwali-face-painting',
    name: 'Eid, Diwali & celebrations',
    title: 'Face Painting & Glitter for Eid, Diwali and Cultural Celebrations',
    metaTitle: 'Eid & Diwali Face Painting London | Festival Celebrations',
    metaDescription: 'Face painting, glitter tattoos and glitter bars for Eid, Diwali, Lunar New Year and community celebrations in London. Family parties, community centres and schools.',
    lead: 'Colour and sparkle for festivals and family celebrations.',
    heroImage: 'adults-1747544c.jpg',
    intro: [
      'We bring face painting and glitter to Eid parties, Diwali celebrations, Lunar New Year events and community festivals across London, for children and adults alike.',
      'Designs can be matched to the celebration: crescent moons and stars, lanterns and diyas, florals and gems, dragons and gold for the New Year.',
    ],
    includes: [
      { title: 'Celebration designs', text: 'Moons and stars, diyas and lanterns, florals, gems and gold.' },
      { title: 'All ages', text: 'Face painting and glitter tattoos for children, glitter looks for adults.' },
      { title: 'Community events', text: 'Mosques, temples, schools and community centres, with several artists if needed.' },
    ],
    goodFor: ['Eid parties', 'Diwali celebrations', 'Lunar New Year events', 'Community festivals', 'School celebrations'],
    faqs: [
      { q: 'Can you avoid certain imagery?', a: 'Of course. Tell us anything to include or avoid and we’ll create a suitable menu.' },
      { q: 'Do you work at community centres?', a: 'Yes, and we can bring several artists for large community events.' },
    ],
    gallery: ['kids', 'adults', 'glitter-tattoos'],
    waText: "Hi Simona! I'd like a quote for a celebration.\nOccasion: \nDate: \nArea / venue: \nNumber of guests: ",
  },
  {
    slug: 'halloween-face-painting-london',
    name: 'Halloween',
    title: 'Halloween Face Painter in London',
    metaTitle: 'Halloween Face Painter London | Spooky Face Painting',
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
