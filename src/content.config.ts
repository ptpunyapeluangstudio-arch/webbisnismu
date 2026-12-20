/**
 * Koleksi artikel blog. Tambah artikel = buat file .md baru di
 * src/content/blog/ dengan frontmatter sesuai schema di bawah.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Title tag bila judul artikel terlalu panjang (maks. 60 karakter). */
    seoTitle: z.string().max(60).optional(),
    description: z.string().max(170),
    /** Topik artikel, mis. "Harga & Biaya". */
    category: z.string().default('Panduan Website'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
