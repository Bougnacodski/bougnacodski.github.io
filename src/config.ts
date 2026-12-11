import type { Lang } from './i18n';

// Toutes les informations personnelles du site, au même endroit.
export const SITE = {
  title: 'Mathieu Besson',
  author: 'Mathieu Besson',
  description: {
    fr: 'Data, apprentissage automatique et mathématiques appliquées : notes, articles et projets.',
    en: 'Data, machine learning and applied mathematics: notes, essays and projects.',
  } satisfies Record<Lang, string>,
  intro: {
    fr: "Data & AI Engineering Manager, douze ans à construire des plateformes data et à livrer des produits data et d'intelligence artificielle. Chez Chanel, j'encadre une équipe d'ingénieurs data, analytics et apprentissage automatique, avec un objectif : faire de la donnée des produits auxquels le métier peut se fier. Ma formation en mathématiques appliquées et en recherche façonne encore ma manière de poser les problèmes. J'écris ici sur les produits data, sur la manière dont les organisations décident de ce qui vaut la peine d'être construit, et sur les mathématiques appliquées.",
    en: "Data & AI Engineering Manager with twelve years building data platforms and shipping data and AI products. At Chanel, I lead a team of data, analytics and ML engineers, focused on turning data into products the business can trust. My background in applied mathematics and research still shapes how I frame problems. I write here about data products, how organisations decide what is worth building, and applied mathematics.",
  } satisfies Record<Lang, string>,
  // `rss: true` : le lien pointe vers le flux de la langue affichée.
  links: [
    { label: 'GitHub', href: 'https://github.com/Bougnacodski' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'RSS', href: '/rss.xml', rss: true },
  ],
};

// Commentaires avec giscus (https://giscus.app), stockés dans les Discussions GitHub du dépôt.
// Les commentaires restent masqués tant que `categoryId` est vide.
// Pour l'obtenir : active les Discussions du dépôt, installe l'application giscus,
// puis recopie la valeur `data-category-id` affichée sur https://giscus.app.
export const COMMENTS = {
  repo: 'Bougnacodski/bougnacodski.github.io',
  repoId: 'R_kgDOVobBJg',
  category: 'Announcements',
  categoryId: 'DIC_kwDOVobBJs4DKwLk',
};
