import type { ImageMetadata } from 'astro';
import data from '../data/gallery.json';

export type Category = 'kids' | 'adults' | 'glitter-bar' | 'corporate' | 'weddings' | 'seasonal' | 'brand' | 'football' | 'glitter-tattoos';
export const CATEGORY_LABELS: Record<Category, string> = {
  kids: 'Children’s face painting',
  adults: 'Adult face painting',
  'glitter-bar': 'Luxury glitter bar',
  corporate: 'Corporate events',
  weddings: 'Weddings & hen parties',
  seasonal: 'Festivals & seasonal events',
  brand: 'Brand activations',
  football: 'Football & sports',
  'glitter-tattoos': 'Glitter tattoos',
};
/** Gallery filter order: Simona's seven categories, then football and glitter tattoos. */
export const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS) as Category[];

export interface GalleryItem { src: ImageMetadata; alt: string; category: Category; featured?: boolean; file: string; focus?: string; }

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true });
const byName = new Map(Object.entries(files).map(([p, m]) => [p.split('/').pop()!, m.default]));

export const gallery: GalleryItem[] = (data as Omit<GalleryItem, 'src'>[])
  .filter((d) => byName.has(d.file))
  .map((d) => ({ ...d, src: byName.get(d.file)! }));

export function pick(opts: { categories?: Category[]; featured?: boolean; limit?: number } = {}): GalleryItem[] {
  let items = gallery.filter((g) => (!opts.categories || opts.categories.includes(g.category)));
  if (opts.featured) items = [...items.filter((g) => g.featured), ...items.filter((g) => !g.featured)];
  return opts.limit ? items.slice(0, opts.limit) : items;
}
export const byFile = (file: string) => gallery.find((g) => g.file === file);

/** Interleave categories (featured first within each) so neighbouring photos differ. */
export function mix(limit?: number): GalleryItem[] {
  const cats: Category[] = ['kids', 'adults', 'glitter-bar', 'glitter-tattoos', 'seasonal', 'corporate', 'brand', 'football', 'weddings'];
  const lists = cats.map((c) => pick({ categories: [c], featured: true }));
  const out: GalleryItem[] = [];
  for (let i = 0; out.length < (limit ?? gallery.length) && lists.some((l) => l.length > i); i++)
    for (const l of lists) if (l[i]) out.push(l[i]);
  return out.slice(0, limit);
}

/**
 * Mix a page's categories so it stays varied but on-topic: the first (main)
 * category takes every other slot, the remaining categories share the rest in
 * turn. Featured photos come first within each category; `offset` rotates each
 * list so neighbouring pages don't show the same photos.
 */
export function blend(categories: Category[], limit = 12, offset = 0): GalleryItem[] {
  const lists = categories.map((c) => {
    const l = pick({ categories: [c], featured: true });
    const k = l.length ? offset % l.length : 0;
    return [...l.slice(k), ...l.slice(0, k)];
  });
  const [main, ...rest] = lists;
  const out: GalleryItem[] = [];
  let m = 0, r = 0, turn = 0;
  const restLeft = () => rest.some((l) => l.length);
  while (out.length < limit && (main.length > m || restLeft())) {
    if (turn % 2 === 0 && main.length > m) out.push(main[m++]);
    else if (restLeft()) {
      for (let tries = 0; tries < rest.length; tries++) {
        const l = rest[r++ % rest.length];
        if (l.length) { out.push(l.shift()!); break; }
      }
    } else if (main.length > m) out.push(main[m++]);
    turn++;
  }
  return out;
}

/** Where the painted design sits in a photo ("x% y%"), so every crop keeps it in frame. */
const focusBySrc = new Map(gallery.map((g) => [g.src.src, g.focus]));
export const focusOf = (img?: ImageMetadata | { src: string } | null): string => (img && focusBySrc.get(img.src)) || '50% 40%';
/** Inline style for an <Image> that is cropped with object-fit: cover. */
export const focusStyle = (img?: ImageMetadata | { src: string } | null) => `object-position: ${focusOf(img)}`;
