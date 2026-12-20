import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Главная + «Обо мне»: src/content/about/<lang>.md
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    location: z.string(),
    heroLines: z.array(z.string()),
    heroText: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    education: z.array(z.object({ school: z.string(), field: z.string(), years: z.string() })),
    certificates: z.array(z.string()),
  }),
});

// Опыт работы: src/content/experience/<lang>/NN-company.md (порядок задаёт поле order)
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    period: z.string(),
    order: z.number(),
    stack: z.array(z.string()).default([]),
  }),
});

// Навыки: src/content/skills/<lang>.md
const skills = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/skills' }),
  schema: z.object({
    groups: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
  }),
});

// Блог: src/content/blog/<lang>/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { about, experience, skills, blog };
