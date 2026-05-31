import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  // MDX/Markdown bodies loaded from src/content/writing
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    note: z.string(), // one-line dek for the list view
    tag: z.string(), // e.g. "transit", "data", "misc"
    date: z.coerce.date(), // frontmatter as YYYY-MM-DD
    read: z.string(), // e.g. "5 min"
  }),
});

export const collections = { writing };
