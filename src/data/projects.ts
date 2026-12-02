// Corporate portfolio (/corporate-portfolio/). Add a project per big job:
// photos are files in src/assets/gallery/ (also listed in gallery.json) or src/assets/portfolio/.
export interface Project {
  client: string;          // must match a name in `clients` (content.ts) to show its logo
  title: string;
  text: string;
  photos: string[];        // file names
  quote?: string;
}
export const projects: Project[] = [
  {
    client: 'Pret A Manger',
    title: 'Face painting for Pret A Manger',
    text: 'Face painting for guests at a Pret A Manger event.',
    photos: ['simona.jpg'],
  },
  {
    client: 'LinkedIn',
    title: 'Face painting for LinkedIn',
    text: 'Face painting for a LinkedIn event.',
    photos: [],
    quote: 'We fell in love with Simona. We loved her energy. We can’t call her a face painter, she’s an artist!',
  },
];
