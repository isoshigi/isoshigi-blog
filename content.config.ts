import { defineCollection, z } from '@nuxt/content'

export const collections = {
  articles: defineCollection({
    source: 'articles/**/*.md',
    type: 'page',
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.string(),
      tags: z.array(z.string()),
      author: z.string(),
    }),
  }),
  people: defineCollection({
    source: 'people/**/*.yaml',
    type: 'data',
    schema: z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      contacts: z.array(z.object({
        site: z.string(),
        url: z.string(),
      })),
      certifications: z.array(z.object({
        name: z.string(),
        date: z.string(),
      })).optional(),
    }),
  }),
}
