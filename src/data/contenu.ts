import { getCollection } from 'astro:content';

export const getRubriques = async () =>
  (await getCollection('rubriques')).sort((a, b) => a.data.ordre - b.data.ordre);

// Les brouillons ne sont visibles qu'en local (npm run dev), jamais sur le site publié.
export const getArticles = async (rubrique?: string) =>
  (await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.brouillon))
    .filter((a) => !rubrique || a.data.rubrique.id === rubrique)
    .sort((a, b) => +b.data.date - +a.data.date || a.data.titre.localeCompare(b.data.titre, 'fr'));
