import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@/lib/site';
import { slugOf } from '@/lib/slug';

export async function GET(context: APIContext) {
  const items = await getCollection('news', (e) => e.data.locale === 'pt' && !e.data.draft);
  items.sort((a, b) => +b.data.pubDate - +a.data.pubDate);

  return rss({
    title: `${SITE.name} — Notícias`,
    description: 'Atualizações curadas para quem roda IA local: modelos, hardware, ferramentas, pesquisa e licenciamento.',
    site: context.site!,
    items: items.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `/pt/news/#${slugOf(entry.id)}`,
      categories: [entry.data.category],
    })),
    customData: '<language>pt-BR</language>',
  });
}
