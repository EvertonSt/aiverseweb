import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@/lib/site';
import { slugOf } from '@/lib/slug';

export async function GET(context: APIContext) {
  const items = await getCollection('news', (e) => e.data.locale === 'en' && !e.data.draft);
  items.sort((a, b) => +b.data.pubDate - +a.data.pubDate);

  return rss({
    title: `${SITE.name} — News`,
    description: 'Curated updates for people who run AI locally: models, hardware, tools, research and licensing.',
    site: context.site!,
    items: items.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `/news/#${slugOf(entry.id)}`,
      categories: [entry.data.category],
    })),
    customData: '<language>en</language>',
  });
}
