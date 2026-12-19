import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALE } from './strings';

type Post = CollectionEntry<'blog'>;

// Identifiant du fil de commentaires : `commentsTerm` si présent, sinon le nom du fichier.
export function commentsTerm(post: Post) {
  return post.data.commentsTerm ?? post.id;
}

export async function getPosts() {
  const posts = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function postPath(post: Post) {
  return `/blog/${post.id}/`;
}
export function tagPath(tag: string) {
  return `/tags/${slugify(tag)}/`;
}

export function formatDate(d: Date) {
  return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
}

export function readingTime(body = '') {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Ajoute le préfixe `base` éventuel (dépôt qui n'est pas <pseudo>.github.io).
export function url(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path.startsWith('http') ? path : `${base}${path}`;
}

// Titres d'articles : *texte* s'affiche en italique sur la page, et sans les astérisques ailleurs (onglet, RSS).
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function titleHtml(title: string) {
  return escapeHtml(title).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
export function plainTitle(title: string) {
  return title.replace(/\*([^*]+)\*/g, '$1');
}
