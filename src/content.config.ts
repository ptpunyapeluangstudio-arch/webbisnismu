/**
 * Koleksi artikel blog. Tambah artikel = buat file .md baru di
 * src/content/blog/ dengan frontmatter sesuai schema di bawah.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /** Title tag bila judul artikel terlalu panjang (maks. 60 karakter). */
    seoTitle: z.string().max(60).optional(),
    description: z.string().max(170),
    /** Topik artikel, mis. "Harga & Biaya". */
    category: z.string().default('Panduan Website'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    /** Gambar sampul 1200×630 (dipakai di kartu, halaman artikel, dan pratinjau saat dibagikan). */
    cover: image().optional(),
    coverAlt: z.string().optional(),
    /** Pertanyaan umum di akhir artikel (tampil di halaman + data terstruktur FAQPage). */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog };
