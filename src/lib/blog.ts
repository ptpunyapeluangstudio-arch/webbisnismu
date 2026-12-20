/** Utilitas blog: daftar artikel, waktu baca, ikon kategori, format tanggal. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

/** Perkiraan waktu baca (±200 kata per menit). */
export function readingMinutes(post: Post): number {
  const words = (post.body ?? '').replace(/[#*_>`[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const categoryIcon = (category: string) =>
  ({
    'Harga & Biaya': 'chart',
    'Memilih Jasa Website': 'search',
    'Strategi Bisnis': 'target',
  })[category] ?? 'book';

export const categoryText: Record<string, string> = {
  'Harga & Biaya': 'Gambaran biaya pembuatan website dan faktor yang memengaruhi harganya.',
  'Memilih Jasa Website': 'Hal yang perlu diperhatikan sebelum memilih jasa pembuatan website.',
  'Strategi Bisnis': 'Peran website dalam membangun kepercayaan dan pertumbuhan bisnis.',
};

export const formatDate = (d: Date) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
