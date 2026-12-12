import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    tags: z.array(z.string()),
    summary: z.string(),
    order: z.number(),
    // Featured projects get the large Work treatment and a full case study.
    featured: z.boolean().default(false),
    // Headline numbers shown first on the card and the case page. Real figures only.
    metrics: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .optional(),
    // Paths under /public, shown on the case page. Placeholders render until added.
    screenshots: z.array(z.string()).optional(),
    highlights: z.array(z.string()),
    links: z
      .object({
        website: z.string().optional(),
        github: z.string().optional(),
        gitlab: z.string().optional(),
        appStore: z.string().optional(),
        playStore: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
