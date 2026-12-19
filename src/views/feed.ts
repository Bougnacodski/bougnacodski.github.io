// Flux RSS : /rss.xml
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { LOCALE } from '../strings';
import { getPosts, plainTitle, postPath } from '../utils';

export async function feed(context: APIContext) {
  const posts = await getPosts();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: plainTitle(post.data.title),
      description: post.data.description,
      pubDate: post.data.date,
      link: `${base}${postPath(post)}`,
      categories: post.data.tags,
    })),
    customData: `<language>${LOCALE.toLowerCase()}</language>`,
  });
}
