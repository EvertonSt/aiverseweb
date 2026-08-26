import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    minutes: z.number().int().positive(),
    tags: z.array(z.string()).default([]),
    locale: z.enum(['en', 'pt']),
    draft: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['models', 'hardware', 'tools', 'research', 'policy']),
    locale: z.enum(['en', 'pt']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides, news };
