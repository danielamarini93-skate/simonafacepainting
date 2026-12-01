// Local landing pages (/face-painter-<slug>/). Every entry carries its own real
// neighbourhoods and well-known local parks so each page is genuinely specific,
// not a copy-paste template with the town name swapped.
import type { Category } from '../lib/gallery';

export interface Area {
  slug: string;          // URL: /face-painter-<slug>/
  name: string;          // borough / town
  region: 'South London' | 'South West London' | 'South East London' | 'Central London' | 'West London' | 'North London' | 'East London' | 'Surrey';
  neighbourhoods: string[];
  parks: string[];       // popular spots for outdoor parties & fun days
  nearby: string[];      // slugs of neighbouring area pages
  intro: string;         // one unique sentence
  photo: Category;       // which gallery category leads the page
}

export const areas: Area[] = [
  { slug: 'croydon', name: 'Croydon', region: 'South London', photo: 'kids',
    neighbourhoods: ['Central Croydon', 'Purley', 'Coulsdon', 'Thornton Heath', 'South Norwood', 'Addiscombe', 'Selsdon', 'Sanderstead', 'Norbury', 'New Addington'],
    parks: ['Lloyd Park', 'Wandle Park', 'Park Hill Park', 'South Norwood Country Park'],
    nearby: ['bromley', 'lambeth', 'merton', 'sutton'],
    intro: 'From birthday parties in Purley to school fairs in South Norwood, we bring face painting and glitter to homes, halls and schools right across Croydon.' },
  { slug: 'lambeth', name: 'Lambeth', region: 'South London', photo: 'kids',
    neighbourhoods: ['Brixton', 'Clapham', 'Streatham', 'Stockwell', 'Kennington', 'Vauxhall', 'Herne Hill', 'West Norwood', 'Waterloo', 'Tulse Hill'],
    parks: ['Brockwell Park', 'Clapham Common', 'Kennington Park', 'Streatham Common'],
    nearby: ['southwark', 'wandsworth', 'croydon', 'westminster'],
    intro: 'Brixton birthdays, Clapham christenings and Streatham school fairs: we bring face painting and glitter across Lambeth.' },
  { slug: 'southwark', name: 'Southwark', region: 'South London', photo: 'adults',
    neighbourhoods: ['Peckham', 'Dulwich', 'Camberwell', 'Bermondsey', 'Rotherhithe', 'East Dulwich', 'Nunhead', 'Elephant & Castle', 'London Bridge', 'Walworth'],
    parks: ['Burgess Park', 'Dulwich Park', 'Peckham Rye Park', 'Southwark Park'],
    nearby: ['lambeth', 'lewisham', 'tower-hamlets', 'westminster'],
    intro: 'From family parties in Dulwich to office events by London Bridge, we cover the whole of Southwark.' },
  { slug: 'wandsworth', name: 'Wandsworth', region: 'South West London', photo: 'kids',
    neighbourhoods: ['Battersea', 'Balham', 'Tooting', 'Putney', 'Earlsfield', 'Southfields', 'Wandsworth Town', 'Nine Elms', 'Roehampton'],
    parks: ['Battersea Park', 'Wandsworth Common', 'Tooting Common', 'King George’s Park'],
    nearby: ['lambeth', 'merton', 'richmond', 'kensington-and-chelsea'],
    intro: 'Party weekends in Battersea, Balham, Tooting and Putney: we come to your home, hall or park across Wandsworth.' },
  { slug: 'lewisham', name: 'Lewisham', region: 'South East London', photo: 'kids',
    neighbourhoods: ['Lewisham', 'Catford', 'Forest Hill', 'Sydenham', 'Brockley', 'Lee', 'Blackheath', 'Deptford', 'Ladywell', 'Hither Green'],
    parks: ['Hilly Fields', 'Mountsfield Park', 'Ladywell Fields', 'Manor House Gardens'],
    nearby: ['southwark', 'greenwich', 'bromley'],
    intro: 'Birthday parties in Brockley, fun days in Catford and fairs in Forest Hill: we cover the whole of Lewisham.' },
  { slug: 'greenwich', name: 'Greenwich', region: 'South East London', photo: 'seasonal',
    neighbourhoods: ['Greenwich', 'Blackheath', 'Charlton', 'Eltham', 'Woolwich', 'Kidbrooke', 'Plumstead', 'Greenwich Peninsula'],
    parks: ['Greenwich Park', 'Charlton Park', 'Eltham Park'],
    nearby: ['lewisham', 'bromley', 'tower-hamlets'],
    intro: 'From Greenwich Park picnics to Woolwich school fairs, we bring colour and sparkle across the Royal Borough.' },
  { slug: 'bromley', name: 'Bromley', region: 'South East London', photo: 'glitter-tattoos',
    neighbourhoods: ['Bromley', 'Beckenham', 'Orpington', 'Chislehurst', 'Penge', 'West Wickham', 'Hayes', 'Petts Wood', 'Crystal Palace'],
    parks: ['Crystal Palace Park', 'Norman Park', 'Kelsey Park', 'Jubilee Country Park'],
    nearby: ['croydon', 'lewisham', 'greenwich'],
    intro: 'Children’s parties and school summer fairs in Bromley, Beckenham and Orpington, with face painting and glitter tattoos.' },
  { slug: 'merton', name: 'Merton & Wimbledon', region: 'South West London', photo: 'kids',
    neighbourhoods: ['Wimbledon', 'Morden', 'Mitcham', 'Raynes Park', 'Colliers Wood', 'South Wimbledon', 'Motspur Park'],
    parks: ['Wimbledon Common', 'Morden Hall Park', 'Cannizaro Park', 'Mitcham Common'],
    nearby: ['wandsworth', 'kingston', 'croydon', 'sutton'],
    intro: 'Wimbledon garden parties, Morden fun days and Mitcham school fairs: we cover the whole of Merton.' },
  { slug: 'sutton', name: 'Sutton', region: 'South London', photo: 'glitter-bar',
    neighbourhoods: ['Sutton', 'Cheam', 'Carshalton', 'Wallington', 'Belmont', 'Worcester Park', 'Hackbridge'],
    parks: ['Nonsuch Park', 'Carshalton Park', 'Beddington Park', 'Oaks Park'],
    nearby: ['merton', 'croydon', 'kingston'],
    intro: 'From Cheam birthday parties to Carshalton community fairs, we bring face painting and glitter to every corner of Sutton.' },
  { slug: 'kingston', name: 'Kingston upon Thames', region: 'South West London', photo: 'adults',
    neighbourhoods: ['Kingston', 'Surbiton', 'New Malden', 'Tolworth', 'Chessington', 'Norbiton', 'Berrylands'],
    parks: ['Canbury Gardens', 'Fairfield Recreation Ground', 'Richmond Park (Kingston Gate)'],
    nearby: ['richmond', 'merton', 'sutton'],
    intro: 'Riverside parties in Kingston, Surbiton birthdays and New Malden festivals: we travel across the whole borough.' },
  { slug: 'richmond', name: 'Richmond & Twickenham', region: 'South West London', photo: 'adults',
    neighbourhoods: ['Richmond', 'Twickenham', 'Teddington', 'Barnes', 'East Sheen', 'Kew', 'Hampton', 'Whitton'],
    parks: ['Richmond Park', 'Bushy Park', 'Marble Hill Park', 'Old Deer Park'],
    nearby: ['kingston', 'wandsworth', 'hammersmith-and-fulham'],
    intro: 'Garden parties in Kew, weddings by the river in Richmond and fun days in Twickenham: we love painting across the borough.' },
  { slug: 'westminster', name: 'Westminster & Central London', region: 'Central London', photo: 'corporate',
    neighbourhoods: ['Mayfair', 'Marylebone', 'Soho', 'Covent Garden', 'Paddington', 'Pimlico', 'St John’s Wood', 'Victoria', 'Fitzrovia'],
    parks: ['Hyde Park', 'Regent’s Park', 'St James’s Park', 'Green Park'],
    nearby: ['kensington-and-chelsea', 'camden', 'southwark', 'lambeth'],
    intro: 'Office parties, store events and brand activations in the West End, plus family parties in Marylebone and St John’s Wood.' },
  { slug: 'kensington-and-chelsea', name: 'Kensington & Chelsea', region: 'West London', photo: 'adults',
    neighbourhoods: ['Chelsea', 'Kensington', 'Notting Hill', 'South Kensington', 'Earl’s Court', 'Holland Park', 'Knightsbridge', 'North Kensington'],
    parks: ['Holland Park', 'Kensington Gardens', 'Ravenscourt Park'],
    nearby: ['westminster', 'hammersmith-and-fulham', 'wandsworth'],
    intro: 'Elegant face art for private parties in Chelsea and Notting Hill, and for events across Kensington.' },
  { slug: 'hammersmith-and-fulham', name: 'Hammersmith & Fulham', region: 'West London', photo: 'kids',
    neighbourhoods: ['Hammersmith', 'Fulham', 'Shepherd’s Bush', 'Parsons Green', 'Chiswick borders', 'White City', 'Brook Green'],
    parks: ['Ravenscourt Park', 'Bishop’s Park', 'South Park', 'Hurlingham Park'],
    nearby: ['kensington-and-chelsea', 'richmond', 'wandsworth'],
    intro: 'Fulham birthday parties, Hammersmith fun days and Shepherd’s Bush school fairs: we cover the whole borough.' },
  { slug: 'hackney', name: 'Hackney', region: 'East London', photo: 'adults',
    neighbourhoods: ['Hackney', 'Dalston', 'Stoke Newington', 'Clapton', 'Homerton', 'Hoxton', 'Shoreditch', 'Hackney Wick'],
    parks: ['London Fields', 'Victoria Park', 'Clissold Park', 'Hackney Downs'],
    nearby: ['islington', 'tower-hamlets', 'camden'],
    intro: 'Festival glitter in Hackney Wick, birthday parties in Stoke Newington and brand events in Shoreditch.' },
  { slug: 'islington', name: 'Islington', region: 'North London', photo: 'kids',
    neighbourhoods: ['Islington', 'Highbury', 'Angel', 'Holloway', 'Canonbury', 'Archway', 'Clerkenwell', 'Barnsbury'],
    parks: ['Highbury Fields', 'Finsbury Park', 'Barnard Park', 'Caledonian Park'],
    nearby: ['hackney', 'camden', 'westminster'],
    intro: 'From Highbury birthday parties to Clerkenwell office events, we bring sparkle across Islington.' },
  { slug: 'camden', name: 'Camden', region: 'North London', photo: 'glitter-bar',
    neighbourhoods: ['Camden Town', 'Hampstead', 'Kentish Town', 'Belsize Park', 'Primrose Hill', 'King’s Cross', 'West Hampstead', 'Bloomsbury'],
    parks: ['Hampstead Heath', 'Primrose Hill', 'Waterlow Park', 'Coram’s Fields'],
    nearby: ['islington', 'westminster', 'hackney'],
    intro: 'Hampstead garden parties, Kentish Town birthdays and King’s Cross corporate events: we cover the whole of Camden.' },
  { slug: 'tower-hamlets', name: 'Tower Hamlets & Canary Wharf', region: 'East London', photo: 'corporate',
    neighbourhoods: ['Canary Wharf', 'Bow', 'Bethnal Green', 'Whitechapel', 'Limehouse', 'Wapping', 'Mile End', 'Isle of Dogs', 'Stepney'],
    parks: ['Victoria Park', 'Mile End Park', 'Mudchute Park', 'Island Gardens'],
    nearby: ['hackney', 'southwark', 'greenwich'],
    intro: 'Corporate family days in Canary Wharf and community fun days in Bow and Bethnal Green.' },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);

/** Map a borough / town name used elsewhere on the site to its area page, if there is one. */
const ALIASES: Record<string, string> = {
  'Kensington & Chelsea': 'kensington-and-chelsea', 'Hammersmith & Fulham': 'hammersmith-and-fulham', 'Tower Hamlets': 'tower-hamlets',
  'Kingston upon Thames': 'kingston', Wimbledon: 'merton', Twickenham: 'richmond', Richmond: 'richmond', Brixton: 'lambeth', Clapham: 'lambeth',
  Streatham: 'lambeth', Battersea: 'wandsworth', Tooting: 'wandsworth', Orpington: 'bromley',
};
export function areaHref(name: string): string | undefined {
  const slug = ALIASES[name] ?? areas.find((a) => a.name === name || a.name.startsWith(name + ' '))?.slug;
  return slug ? `/face-painter-${slug}/` : undefined;
}
