export const reviews = [
  { name: 'Catia Alam', text: "Simona is by far one of the most talented face painters we have come across. Her artwork is exceptional and we couldn't have asked for more! She is such a lovely person and went above and beyond to make my daughter's party a memorable experience. Please book Simona, you won't regret it." },
  { name: 'Nur Atif', text: "Amazing experience with Simona. She painted so well and was so creative at my daughter's 4th birthday party. My kids and her friends were happy. Simona even painted the parents as well. Highly recommend." },
  { name: 'Hodaya Siluk', text: 'Simona was just wonderful with the kids. She made sure every child was painted and was super creative with the requests. I highly recommend her for birthdays and events.' },
  { name: 'Maisha A', text: "Amazing service from Claire (the face painter) throughout! All the kids enjoyed getting their face painted and were really happy with their final look. Simona was very quick and helpful with providing me with a face painter last minute and communicated with me very well! I 100% recommend Simona's face painting service and will be using them again for future events!" },
  { name: 'Andrew Asman', text: 'Fantastic face painting for a 5-year-old’s party, super easy to deal with. Big recommendation.' },
  { name: 'LinkedIn', text: "We fell in love with Simona. We loved her energy. We can't call her a face painter, she's an artist!" },
];

export const clients = [
  { name: 'LinkedIn', file: 'LinkedIn-logo.jpg' },
  { name: 'Pret A Manger', file: 'pret-a-manger-logo.jpg' },
  { name: 'Decathlon', file: 'Decathlon-Logo.jpg' },
  { name: 'The Francis Crick Institute', file: 'crick-institute-logo-2.jpg' },
  { name: 'Brunel Museum', file: 'brunel-logo.jpg' },
  { name: 'Colozoo', file: 'colozoo-logo.jpg' },
  { name: 'Bizzie Bodies', file: 'bizzie_logo-2.jpg' },
];

export const trust = [
  { title: 'DBS checked', text: 'Checked for working with children' },
  { title: 'Fully insured', text: 'Public Liability cover up to £10m' },
  { title: 'Skin-safe products', text: 'Professional cosmetic-grade paints' },
  { title: 'Eco glitter', text: 'Biodegradable, cosmetic-grade sparkle' },
];

export const pricing = [
  { name: 'Private Parties', price: 130, text: 'Birthdays, christenings and family celebrations at home or at your venue.', popular: true },
  { name: 'Corporate Events', price: 180, per: 'Minimum 2 hours', text: 'Staff parties, family fun days, brand activations and store events.' },
];

export const boroughs = [
  'Southwark', 'Lambeth', 'Lewisham', 'Greenwich', 'Wandsworth', 'Croydon', 'Westminster', 'Kensington & Chelsea',
  'Hammersmith & Fulham', 'Tower Hamlets', 'Hackney', 'Islington', 'Newham', 'Camden', 'Brixton', 'Clapham', 'Battersea',
  'Streatham', 'Tooting', 'Wimbledon', 'Richmond', 'Kingston upon Thames', 'Sutton', 'Bromley', 'Bexley', 'Ilford',
  'Romford', 'Orpington',
];
export const towns = ['Walton-on-Thames', 'Esher', 'Weybridge', 'Twickenham', 'Dartford', 'Sevenoaks'];

export interface Faq { id: string; q: string; a: string[]; group: 'Booking' | 'On the day' | 'Safety & products'; }
export const faqs: Faq[] = [
  { id: 'cost', group: 'Booking', q: 'How much does a face painter cost?', a: ['Hiring a face painter in London starts from £130 for [private parties](/private-party-face-painting/) and £180 for [corporate events](/corporate-event-face-painting/) (minimum 2 hours), including all paints, glitter and materials. The final price depends on how long you need us, the number of artists and your location. See our [pricing](/pricing/) for details.'] },
  { id: 'minimum-booking', group: 'Booking', q: 'How long can I book for?', a: ['Bookings start from 1 hour, with [prices from £130](/pricing/). For bigger groups we’ll recommend how long to book so everyone gets painted.'] },
  { id: 'glitter-price', group: 'Booking', q: 'How much does a glitter bar or glitter tattoos cost?', a: ['A [glitter bar](/luxury-glitter-bar/), [glitter tattoos](/services/glitter-tattoos-children-adults/), extra artists and themed packages are quoted per event, because the price depends on how long you need us, how many guests you expect and how many artists are needed. [Send us your details](/contact/) and we’ll put together a quote.'] },
  { id: 'travel', group: 'Booking', q: 'Do you charge for travel?', a: ['We cover all of [London, plus Surrey and Essex](/areas-we-cover/). A small travel fee may apply outside our usual areas, and we’ll tell you before you book.'] },
  { id: 'faces-per-hour', group: 'Booking', q: 'How many faces can you paint per hour?', a: ['Around 10 faces per hour for detailed designs (about 3–4 minutes each). For busier events we offer simplified designs of about 2 minutes each, so up to 15 faces per hour. For large events we can bring multiple artists.', 'These are estimates: the real number depends on how complex the designs are and how busy the event is.'] },
  { id: 'planning', group: 'Booking', q: 'How long should I book for?', a: ['It depends on the number of guests and how detailed the designs are. To avoid queues or disappointment, plan for the maximum number of people who may want to be painted. Tell us your guest numbers on WhatsApp or through our [contact form](/contact/) and we’ll recommend the right length.'] },
  { id: 'themes', group: 'Booking', q: 'Can you match my party theme?', a: ['Absolutely! We love creating looks that fit your theme, costume or brand colours. If you’re not sure, browse our [face paint ideas](/face-paint-ideas/) and [gallery](/gallery/) for inspiration.'] },
  { id: 'packages', group: 'Booking', q: 'Do you have packages for different budgets?', a: ['Yes. Every event is different, so we offer tailored packages depending on the number of guests, event duration, services and number of artists required, including face painting and [glitter bar](/services/glitter-bar-kids-adults/) combos. [Get in touch](/contact/) and we’ll help you find the best option.'] },
  { id: 'monetised', group: 'Booking', q: 'Can you work pay-per-face at fairs and festivals?', a: ['Yes, pay-per-face and other monetised setups can be arranged in advance for [school fairs](/school-fair-face-painting/) and [festivals](/festival-glitter-bar/).'] },
  { id: 'areas', group: 'Booking', q: 'Which areas do you cover?', a: ['All of London, from [Central London](/face-painter-central-london/), the [City](/face-painter-city-of-london/) and [Canary Wharf](/face-painter-canary-wharf/) to every borough, plus [Surrey](/face-painter-surrey/) and [Essex](/face-painter-essex/), usually up to about an hour’s travel. A small travel fee may apply outside our usual areas. See our [Areas We Cover](/areas-we-cover/) page.'] },
  { id: 'setup', group: 'On the day', q: 'When do you arrive and how much space do you need?', a: ['We usually arrive about 15 minutes before the start time to set up. Set-up and pack-down are not included in the booked time. If you’d like us to arrive more than an hour early, a small standby fee applies (see our [terms](/terms-conditions/)).'] },
  { id: 'equipment', group: 'On the day', q: 'Do I need to provide a table and chairs?', a: ['We can provide tables, chairs, gazebos and tablecloths if needed. For smaller setups near public transport or in [Central London](/face-painter-central-london/), we’ll confirm whether you need to provide a table and two chairs.'] },
  { id: 'access', group: 'On the day', q: 'What about parking and venue access?', a: ['Please let us know in advance about any access issues, parking restrictions or special directions for your venue.'] },
  { id: 'lighting', group: 'On the day', q: 'Do you need special lighting?', a: ['Good lighting helps, especially for evening events. We can bring suitable lighting if requested beforehand.'] },
  { id: 'outdoor', group: 'On the day', q: 'Can you work at outdoor events?', a: ['Yes! For outdoor bookings please make sure there is a covered area for us to work under (or ask us to bring a gazebo).'] },
  { id: 'age', group: 'Safety & products', q: 'Is there a minimum age?', a: ['Our insurance does not cover face painting for children under 3. At a parent’s discretion, we can paint a small design on the arm of children aged 2–3. The [glitter bar](/services/glitter-bar-kids-adults/) is for ages 7 and up.'] },
  { id: 'products', group: 'Safety & products', q: 'Are your products safe?', a: ['We use professional-quality face paints, cosmetic-grade glitters and make-up products intended for cosmetic use and compliant with applicable UK cosmetic safety regulations, and we work to high hygiene standards ([insurance, DBS & safety](/insurance-dbs-safety/)). Although adverse reactions are uncommon, skin sensitivities or allergic reactions cannot be completely ruled out, so please tell us about any allergies or sensitive skin before the event.'] },
  { id: 'eco', group: 'Safety & products', q: 'Do you have eco-friendly options?', a: ['Yes, sustainability matters to us. Ask about our biodegradable eco-glitter and eco-friendly [glitter bar](/services/glitter-bar-kids-adults/) options.'] },
  { id: 'skin', group: 'Safety & products', q: 'What if someone has a skin reaction?', a: ['In the unlikely event of itching, redness or swelling, remove the paint straight away with water and a soft cloth. Avoid soap or baby wipes, which can irritate the skin further.'] },
  { id: 'removal', group: 'Safety & products', q: 'How do I remove face paint?', a: ['Face paint comes off easily with warm water and mild soap. Some strong colours may lightly stain the skin; this fades naturally or can be removed gently with baby oil (unless allergic). Paint on clothing should wash out in a normal cycle.'] },
  { id: 'cannot-paint', group: 'Safety & products', q: 'Is there anyone you can’t paint?', a: ['For everyone’s safety we don’t paint anyone with cold sores, conjunctivitis, open wounds or contagious skin or eye infections.'] },
  { id: 'consent', group: 'Safety & products', q: 'Do you need parental consent?', a: ['We assume any child under 16 who queues or asks to be painted has the consent of a parent, guardian or supervising adult, unless told otherwise. We always ask parents before taking or sharing photos of children (see our [privacy policy](/privacy-policy/)).'] },
  { id: 'conduct', group: 'Safety & products', q: 'Is there a code of conduct?', a: ['We won’t paint imagery that could be considered offensive or inappropriate, and abusive or threatening behaviour towards our artists won’t be tolerated. Full details are in our [terms & conditions](/terms-conditions/).'] },
];
export const getFaqs = (ids: string[] = []) => ids.map((id) => faqs.find((f) => f.id === id)!).filter(Boolean);
