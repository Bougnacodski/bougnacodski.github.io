// Toutes les informations personnelles du site, au même endroit.
export const SITE = {
  title: 'Mathieu Besson',
  author: 'Mathieu Besson',
  description: 'Data, machine learning and applied mathematics: notes, essays and projects.',
  // Photo de l'accueil, dans public/.
  photo: '/images/portrait.jpg',
  // Un élément par paragraphe.
  intro: [
    'Data & AI Engineering Manager with twelve years of experience building and shipping platforms, data and AI products in production.',
    'I am a builder who leads teams of data, analytics and ML engineers to turn data into products the business can trust, drawing on my background in applied mathematics and research to frame problems.',
    'I write here about data and AI products, how organisations decide what is worth building, and AI alignment.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Bougnacodski' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mathieu-besson-engineering-manager/' },
    { label: 'RSS', href: '/rss.xml' },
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
