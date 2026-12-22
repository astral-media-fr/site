# ASTRAL Media : consignes pour les IA

Site statique Astro d'un média francophone d'astronomie amateur, géré par quatre personnes.

- Avant de proposer une modification : `npm install`, puis `npm run build` doit passer.
- Textes du site, noms de fichiers de contenu et messages de commit en français.
- Travailler sur une branche et ouvrir une pull request. `main` est la version en ligne.
- Un article = un fichier dans `src/content/articles/`. Une rubrique = un fichier dans `src/content/rubriques/` ; le menu et la page se créent tout seuls.
- Les champs sont définis à deux endroits qui doivent rester identiques : `src/content.config.ts` et `public/admin/config.yml`.
- Couleurs et polices : variables en haut de `src/styles/global.css`. Vérifier le mode clair et le mode sombre.
- Le dépôt est peut-être public : jamais de mot de passe, de clé d'API ni de donnée personnelle.
- Ne pas inventer de chiffres ni de sources scientifiques.
