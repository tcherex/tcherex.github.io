import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const jogos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/jogos' }),
  schema: z.object({
    titulo: z.string(),
    repo: z.string(),
    genero: z.string(),
    status: z.enum(['Ideia', 'Protótipo jogável', 'Demo', 'Em produção', 'Lançado']),
    resumo: z.string(),
    ordem: z.number(),
    destaque: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    cor: z.string().default('#3B2A63'),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/devlog' }),
  schema: z.object({
    titulo: z.string(),
    data: z.coerce.date(),
    resumo: z.string(),
    jogo: z.string().optional(),
  }),
});

export const collections = { jogos, devlog };
