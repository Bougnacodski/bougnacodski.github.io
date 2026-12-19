// Locale used for dates and metadata.
export const LOCALE = 'en-GB';

// Fixed pages and their address.
export const ROUTES = {
  home: '/',
  blog: '/blog/',
  projects: '/projects/',
  cv: '/cv/',
} as const;

// All interface labels.
export const UI = {
  'nav.blog': 'Writing',
  'nav.projects': 'Projects',
  'nav.cv': 'CV',
  'cv.title': 'CV',
  'cv.description': "Mathieu Besson's professional experience.",
  'cv.about': 'About',
  'cv.experience': 'Experience',
  'cv.education': 'Education',
  'cv.publications': 'Publications',
  'cv.sections': 'CV sections',
  'cv.abstract': 'Abstract',
  'cv.read': 'Read the paper →',
  'cv.certifications': 'Certifications',
  'cv.credential': 'Show credential →',
  'cv.topSkills': 'Top skills',
  'cv.present': 'Present',
  'cv.print': 'Download as PDF',
  'cv.duration': (y: number, m: number) =>
    [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo${m > 1 ? 's' : ''}` : ''].filter(Boolean).join(' '),
  'home.hello': "Hi, I'm Mathieu.",
  'home.latest': 'Latest writing',
  'home.allPosts': 'All posts →',
  'home.projects': 'Projects',
  'home.allProjects': 'All projects →',
  'blog.title': 'Writing',
  'blog.description': 'All posts, newest first.',
  'blog.count': (n: number) => `${n} post${n > 1 ? 's' : ''}, newest first.`,
  'blog.empty': 'Nothing here yet.',
  'post.back': '← Writing',
  'post.readingTime': (n: number) => `${n} min read`,
  'post.updated': 'updated',
  'post.draft': 'draft',
  'post.toc': 'Contents',
  'post.prev': '← Previous',
  'post.next': 'Next →',
  'post.neighbours': 'Nearby posts',
  'tag.title': (t: string) => `Topic: ${t}`,
  'tag.back': '← All posts',
  'tag.count': (n: number) => `${n} post${n > 1 ? 's' : ''}`,
  'projects.title': 'Projects',
  'projects.description': 'Side projects, experiments and open-source code.',
  'project.view': 'Visit →',
  'project.code': 'Source code →',
  'theme.toggle': 'Toggle theme',
  'nav.label': 'Main navigation',
  '404.title': "This page doesn't exist.",
  '404.back': 'Back to home',
  'comments.title': 'Comments',
  'comments.note': 'Comments are powered by GitHub: you need a GitHub account to take part.',
} as const;

export function t<K extends keyof typeof UI>(key: K): (typeof UI)[K] {
  return UI[key];
}
