/** Utilitas blog: daftar artikel, waktu baca, ikon kategori, format tanggal. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Artikel terjadwal: artikel dengan tanggal terbit di masa depan belum ditampilkan
 * (tidak dibuat halamannya dan tidak masuk sitemap). Tanggal dihitung dalam WIB (UTC+7),
 * jadi build otomatis tiap pagi (06.05 WIB) langsung menerbitkan artikel bertanggal hari itu.
 */
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
export const isPublished = (published: Date, now = Date.now()) => published.getTime() <= now + WIB_OFFSET_MS;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft && isPublished(data.published));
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
    'Panduan Website': 'book',
    'SEO & Pemasaran': 'chart',
    'Aplikasi Bisnis': 'app',
  })[category] ?? 'book';

export const categoryText: Record<string, string> = {
  'Harga & Biaya': 'Gambaran biaya pembuatan website dan faktor yang memengaruhi harganya.',
  'Memilih Jasa Website': 'Hal yang perlu diperhatikan sebelum memilih jasa pembuatan website.',
  'Strategi Bisnis': 'Peran website dalam membangun kepercayaan dan pertumbuhan bisnis.',
  'Panduan Website': 'Panduan teknis dan praktis untuk merencanakan, membuat, dan mengelola website.',
  'SEO & Pemasaran': 'Cara membuat website mudah ditemukan di Google dan menghasilkan calon pelanggan.',
  'Aplikasi Bisnis': 'Aplikasi web untuk merapikan operasional perusahaan.',
};

export const formatDate = (d: Date) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
