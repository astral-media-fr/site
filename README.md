# ASTRAL Media

Le site d'ASTRAL Media, construit avec [Astro](https://astro.build).

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Un article | `src/content/articles/` ou la page `/admin/` du site |
| Une rubrique, ou en ajouter une | `src/content/rubriques/` ou `/admin/` |
| Le nom, l'e-mail, les infos légales | `src/data/site.json` ou `/admin/` |
| L'accueil | `src/pages/index.astro` |
| La fiche de la table équatoriale | `src/pages/projets/table-equatoriale.astro` |
| Le menu et le bas de page | `src/components/Header.astro` et `Footer.astro` |
| Les couleurs et le style | `src/styles/global.css` |

## Voir le site sur son ordinateur

Il faut [Node.js](https://nodejs.org) 22.12 ou plus récent.

```
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:4321. Les brouillons y sont visibles, pas sur le site publié.
