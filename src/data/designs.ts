// "Face paint ideas" pages (/face-paint-ideas/<slug>/): popular designs people search for,
// each shown with Simona's own photos and doubling as a themed-party page.
export interface Design {
  slug: string;
  name: string;            // short label
  title: string;           // H1
  metaTitle: string;
  metaDescription: string;
  lead: string;
  photos: string[];        // gallery files, best first
  intro: string[];
  variations: string[];
  time: string;            // how long it takes
  party: { title: string; text: string };
  faqs: { q: string; a: string }[];
}

export const designs: Design[] = [
  {
    slug: 'butterfly',
    name: 'Butterfly',
    title: 'Butterfly Face Paint Ideas',
    metaTitle: 'Butterfly Face Paint Ideas | London Face Painter',
    metaDescription: 'Butterfly face paint ideas from a professional London face painter: pastel, neon, rainbow and snowflake butterflies with glitter. See real photos and book for your party.',
    lead: 'The most requested design at every party, in every colour.',
    photos: ['kids-b70f41ac.jpg', 'kids-13df2d62.jpg', 'kids-3ab49e2f.jpg', 'kids-36a06845.jpg', 'kids-4bfd9b1e.jpg', 'kids-b0e878be.jpg', 'kids-6f182d15.jpg', 'kids-08722ed6.jpg', 'kids-0189582a.jpg', 'glitter-tattoos-b68c7d09.jpg'],
    intro: [
      'A butterfly is the design we paint most, and no two are ever the same. Wings sweep across the eyes and up over the brows, with blended colour, fine white highlights and a touch of glitter.',
      'Children choose the colours, from soft pastels and rainbow wings to bright neon, icy blue snowflake wings for winter parties and floral butterflies for garden parties.',
    ],
    variations: ['Pastel rainbow wings', 'Neon butterfly', 'Snowflake butterfly', 'Floral butterfly', 'Butterfly mask', 'Small cheek butterfly'],
    time: 'About 3–5 minutes for a full butterfly, 1–2 minutes for a cheek design.',
    party: { title: 'Butterfly & garden parties', text: 'For a butterfly or fairy-garden party we can paint every guest in matching colours, add glitter tattoos for the youngest and bring a menu of wing designs to choose from.' },
    faqs: [
      { q: 'Can you paint a butterfly in any colour?', a: 'Yes. Children pick their favourite colours, or we can match your party theme.' },
      { q: 'Is a butterfly suitable for toddlers?', a: 'For children aged 2–3 we paint a small butterfly on the cheek or arm. Full face designs are for ages 3 and up.' },
    ],
  },
  {
    slug: 'tiger',
    name: 'Tiger',
    title: 'Tiger Face Paint Ideas',
    metaTitle: 'Tiger Face Paint Ideas | Orange, White & Neon Tigers',
    metaDescription: 'Tiger face paint ideas by a professional London face painter: classic orange, golden, white and neon tigers. Real photos from parties, plus leopard and animal designs.',
    lead: 'A roaring classic for boys and girls of every age.',
    photos: ['kids-1bf337db.jpg', 'kids-cfcc2d18.jpg', 'kids-990882ce.jpg', 'kids-356c9114.jpg', 'kids-9dec5dfc.jpg', 'kids-e4e0f7c5.jpg', 'kids-059d09f2.jpg', 'adults-228ecbd2.jpg'],
    intro: [
      'The tiger is a party favourite: a bold blended base, crisp black stripes, a white muzzle and a little nose and whiskers. It looks brilliant in photos and lasts all party.',
      'We paint classic orange tigers, golden tigers, snowy white tigers and neon tribal tigers, plus leopards and cheetahs for animal lovers. Grown-ups ask for them too!',
    ],
    variations: ['Classic orange tiger', 'Golden tiger', 'White snow tiger', 'Neon tribal tiger', 'Leopard', 'Half-face tiger'],
    time: 'About 4–5 minutes for a full tiger face.',
    party: { title: 'Jungle & safari parties', text: 'For a jungle or safari party we bring a menu of tigers, leopards, lions and monkeys, so every guest leaves as their favourite animal.' },
    faqs: [
      { q: 'Can adults have a tiger face paint?', a: 'Yes. Full tiger faces are popular with adults at festivals, fun runs and charity events.' },
      { q: 'Will the stripes smudge?', a: 'Our professional paints dry quickly and stay put. They come off easily with warm water and mild soap.' },
    ],
  },
  {
    slug: 'unicorn',
    name: 'Unicorn',
    title: 'Unicorn Face Paint & Unicorn Party Ideas',
    metaTitle: 'Unicorn Face Paint Ideas & Unicorn Party Face Painting',
    metaDescription: 'Unicorn face paint ideas with rainbow horns, flower crowns, stars and glitter, plus unicorn glitter tattoos. Real photos by a London face painter. Book for your unicorn party.',
    lead: 'Rainbow horns, flower crowns and plenty of sparkle.',
    photos: ['kids-81ee2067.jpg', 'kids-e28142c1.jpg', 'kids-81a952a8.jpg', 'kids-11dbe479.jpg', 'kids-3255ac11.jpg', 'kids-0378f832.jpg', 'kids-3ff03a90.jpg', 'glitter-tattoos-54f2e9e4.jpg', 'glitter-tattoos-7117dd3d.jpg'],
    intro: [
      'A unicorn is pure magic: a golden or rainbow horn on the forehead, a crown of flowers, swirling mane colours and stars, finished with glitter and gems.',
      'For unicorn parties we often pair face painting with unicorn glitter tattoos, which are quick and last for days, so even the youngest guests get some sparkle.',
    ],
    variations: ['Rainbow unicorn crown', 'Golden horn with flowers', 'Pastel unicorn with stars', 'Unicorn glitter tattoo', 'Small cheek unicorn'],
    time: 'About 4–5 minutes for a full unicorn design.',
    party: { title: 'Unicorn parties', text: 'We can paint every guest in matching rainbow colours, add unicorn glitter tattoos and a glitter bar for older children, so the whole party sparkles.' },
    faqs: [
      { q: 'What age is a unicorn design for?', a: 'All ages from 3. Younger children can have a small cheek design or a glitter tattoo on the arm.' },
      { q: 'Do you use gems and glitter?', a: 'Yes, cosmetic-grade biodegradable glitter and skin-safe gems.' },
    ],
  },
  {
    slug: 'superhero',
    name: 'Superheroes',
    title: 'Superhero Face Paint Ideas',
    metaTitle: 'Superhero Face Paint Ideas | Spider, Bat & Ninja Masks',
    metaDescription: 'Superhero face paint ideas from a London face painter: spider masks, bat masks, ninja masks and lightning bolts. Real photos and superhero party face painting.',
    lead: 'Masks for every hero: spiders, bats, ninjas and more.',
    photos: ['kids-363574a6.jpg', 'kids-01b4c17f.jpg', 'kids-5b34e693.jpg', 'kids-d562ead1.jpg', 'kids-cfa402e0.jpg', 'kids-e5006673.jpg', 'kids-8b7cb9f5.jpg', 'kids-414e148a.jpg', 'kids-4f403bec.jpg', 'glitter-tattoos-1fa53297.jpg'],
    intro: [
      'Superhero masks are the most popular choice for boys at parties. We paint full spider masks with webs, bat masks, ninja masks and bold lightning bolts, all crisp and bright.',
      'Not everyone wants a full face, so we also paint small hero logos and lightning bolts on the cheek, which are quick and great for little ones.',
    ],
    variations: ['Spider mask with webs', 'Bat mask', 'Ninja mask', 'Lightning bolt', 'Pirate', 'Cheek logo designs'],
    time: 'About 3–5 minutes for a mask, under 2 minutes for a cheek design.',
    party: { title: 'Superhero parties', text: 'For a superhero party we bring a menu of masks and logos so every guest can choose their hero, plus quick glitter tattoos for busy parties.' },
    faqs: [
      { q: 'Can you paint my child’s favourite hero?', a: 'Yes. Tell us who they love and we’ll paint a mask or design inspired by them.' },
      { q: 'How long does a full mask take?', a: 'About 3–5 minutes, depending on detail.' },
    ],
  },
  {
    slug: 'princess',
    name: 'Princess & fairy',
    title: 'Princess & Fairy Face Paint Ideas',
    metaTitle: 'Princess & Fairy Face Painter | Princess Party Ideas',
    metaDescription: 'Princess and fairy face paint ideas: crowns, tiaras, snow queens and fairy wings with glitter and gems. Real photos from London princess parties. Book a face painter.',
    lead: 'Crowns, tiaras, snow queens and fairy wings.',
    photos: ['kids-c0bd6932.jpg', 'kids-2abe5562.jpg', 'kids-57ecf328.jpg', 'kids-cc8cd90b.jpg', 'kids-628d8d47.jpg', 'kids-0fab9442.jpg', 'kids-9f26ee8a.jpg', 'glitter-tattoos-368badaf.jpg'],
    intro: [
      'For a princess party we paint crowns and tiaras across the forehead, swirls and flowers around the eyes, and finish with gems and glitter so every guest feels royal.',
      'Icy snow queen designs, fairy wings and flower crowns are just as popular, and each one is matched to your party colours.',
    ],
    variations: ['Princess crown with gems', 'Tiara with flowers', 'Snow queen', 'Fairy wings', 'Flower crown', 'Fairy glitter tattoo'],
    time: 'About 3–5 minutes per design.',
    party: { title: 'Princess parties', text: 'We can paint matching crowns for every guest, add a glitter bar for older children and bring sparkle for the grown-ups too.' },
    faqs: [
      { q: 'Can you match our party dress colours?', a: 'Yes. Tell us the theme and colours and we’ll design to match.' },
      { q: 'Do you add gems?', a: 'Yes, skin-safe gems and cosmetic-grade glitter.' },
    ],
  },
  {
    slug: 'day-of-the-dead',
    name: 'Day of the Dead',
    title: 'Day of the Dead & Sugar Skull Face Paint',
    metaTitle: 'Day of the Dead & Sugar Skull Face Paint London',
    metaDescription: 'Day of the Dead and sugar skull face paint by a professional London face painter: detailed skulls with roses, gems and colour. Real photos. Book for Halloween and events.',
    lead: 'Detailed sugar skulls with roses, colour and gems.',
    photos: ['seasonal-b09d8866.jpg', 'kids-bbfbf87a.jpg', 'seasonal-ffd3d68d.jpg', 'seasonal-cc8c5cb9.jpg', 'seasonal-9f5c90a4.jpg'],
    intro: [
      'Sugar skulls are one of our favourite designs to paint: a white skull base, ornate swirls and dots, coloured eyes and painted roses, finished with gems.',
      'They’re popular for Halloween, Day of the Dead celebrations, themed parties and festivals, and we can paint a full face for adults or a softer half-face for children.',
    ],
    variations: ['Full sugar skull', 'Half-face skull with roses', 'Child-friendly sugar skull', 'Gem and glitter skull'],
    time: 'About 8–15 minutes for a full detailed skull, so tell us when you book.',
    party: { title: 'Halloween & Day of the Dead events', text: 'For venues, bars and themed parties we can bring several artists so everyone gets a detailed skull without long queues.' },
    faqs: [
      { q: 'How long does a sugar skull take?', a: 'A full detailed design takes about 8–15 minutes. We can offer quicker half-face versions for busy events.' },
      { q: 'Is it suitable for children?', a: 'Yes. We paint softer, colourful sugar skulls for children.' },
    ],
  },
  {
    slug: 'dragon',
    name: 'Dragons',
    title: 'Dragon Face Paint Ideas',
    metaTitle: 'Dragon Face Paint Ideas | London Face Painter',
    metaDescription: 'Dragon face paint ideas: green dragon eyes, scales wrapping around the face and rainbow dragons. Real photos from London parties by a professional face painter.',
    lead: 'Scales, horns and fiery eyes.',
    photos: ['kids-4b30b861.jpg', 'kids-60c80935.jpg', 'kids-a19e9b32.jpg'],
    intro: [
      'Dragons are a brilliant choice for children who want something a little different: scales wrapping around the eye, a curling tail across the cheek and horns over the brow.',
      'We paint fierce green dragons, rainbow dragons and cute cheek dragons, with shimmer that catches the light.',
    ],
    variations: ['Green dragon eye', 'Dragon wrapping around the face', 'Rainbow dragon', 'Cute cheek dragon'],
    time: 'About 4–5 minutes for a full dragon.',
    party: { title: 'Dragon & knights parties', text: 'Pair dragons with knights, princesses and wizards for a fairytale party everyone can join.' },
    faqs: [
      { q: 'Can you paint a dragon in any colour?', a: 'Yes, from classic green to red, blue or rainbow.' },
    ],
  },
  {
    slug: 'animal',
    name: 'Animals',
    title: 'Animal Face Paint Ideas',
    metaTitle: 'Animal Face Paint Ideas | Cats, Puppies, Foxes & More',
    metaDescription: 'Animal face paint ideas by a London face painter: kittens, puppies, foxes, leopards, hedgehogs and cats. Real photos from parties. Book for your animal-themed party.',
    lead: 'Kittens, puppies, foxes and more.',
    photos: ['kids-a41cb88e.jpg', 'kids-aefd1b12.jpg', 'kids-6b92de7a.jpg', 'kids-36e42b69.jpg', 'kids-8a8ce965.jpg', 'kids-6d403a23.jpg', 'kids-67549118.jpg', 'kids-1fcdc4a6.jpg', 'kids-834bb46a.jpg', 'kids-92baed63.jpg', 'kids-705f651f.jpg', 'adults-30cbb364.jpg', 'glitter-tattoos-b87b1807.jpg'],
    intro: [
      'Animal faces never go out of style. We paint kittens with lace details, spotty puppies with pink tongues, foxes, hedgehogs, leopards and rainbow cats.',
      'They’re perfect for farm, zoo and pet-themed parties, and we can paint quick cheek animals for the youngest guests.',
    ],
    variations: ['Kitten', 'Dalmatian puppy', 'Fox', 'Hedgehog', 'Rainbow cat', 'Leopard'],
    time: 'About 3–5 minutes per full face.',
    party: { title: 'Animal & zoo parties', text: 'For a zoo, farm or pet party we bring a menu of animals so every guest can choose their favourite.' },
    faqs: [
      { q: 'Can you paint our pet?', a: 'Send us a photo before the party and we’ll do our best to paint a design inspired by them.' },
    ],
  },
];
export const getDesign = (slug: string) => designs.find((d) => d.slug === slug);
