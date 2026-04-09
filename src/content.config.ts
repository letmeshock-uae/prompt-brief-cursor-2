import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title:       z.string(),
    category:    z.enum(['residential', 'commercial', 'public']),
    year:        z.number().int().min(2000).max(2030),
    location:    z.string().optional(),
    area:        z.number().optional(),
    coverImage:  z.string(),
    gallery:     z.array(z.string()).min(3),
    isPrivate:   z.boolean().default(false),
    featured:    z.boolean().default(false),
    description: z.string(),
  }),
})

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title:       z.string(),
    publishedAt: z.coerce.date(),
    coverImage:  z.string(),
    excerpt:     z.string().max(200),
    tags:        z.array(z.string()).optional(),
  }),
})

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name:  z.string(),
    role:  z.string(),
    photo: z.string(),
  }),
})

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title:       z.string(),
    description: z.string(),
    stages:      z.array(z.string()),
    price:       z.string().optional(),
    order:       z.number().default(0),
  }),
})

export const collections = { projects, articles, team, services }
