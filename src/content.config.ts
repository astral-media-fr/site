import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const vide = (v: unknown) => (v === '' || v === null ? undefined : v);
const texte = z.preprocess(vide, z.string().optional());

// Un fichier = une rubrique du menu.
const rubriques = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/rubriques' }),
  schema: z.object({
    menu: z.string(),
    titre: z.string(),
    description: z.string(),
    image: z.string(),
    ordre: z.number(),
    cartes: z
      .array(z.object({ titre: z.string(), etiquette: z.string(), texte: z.string(), bandeau: texte, lien: texte, texteLien: texte }))
      .nullish(),
  }),
});

// Un fichier = un article.
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    titre: z.string(),
    rubrique: reference('rubriques'),
    theme: texte,
    auteur: texte,
    resume: z.string(),
    date: z.coerce.date(),
    brouillon: z.boolean().default(true),
    couverture: texte,
    entete: texte,
    bandeau: texte,
  }),
});

export const collections = { rubriques, articles };
