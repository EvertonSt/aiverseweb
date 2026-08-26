import type { Locale } from '@/i18n/ui';
import { SITE } from './site';

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  description: SITE.tagline,
  inLanguage: ['en', 'pt-BR'],
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE.url}/models?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
});

export const articleJsonLd = (opts: {
  title: string;
  description: string;
  path: string;
  date: Date;
  locale: Locale;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: opts.title,
  description: opts.description,
  datePublished: opts.date.toISOString(),
  url: `${SITE.url}${opts.locale === 'pt' ? '/pt' : ''}${opts.path}`,
  inLanguage: opts.locale === 'pt' ? 'pt-BR' : 'en',
  author: { '@type': 'Organization', name: SITE.name },
  publisher: { '@type': 'Organization', name: SITE.name },
});

export const datasetJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: `${SITE.name} open-weight model directory`,
  description:
    'Curated catalog of open-weight AI models with parameters, quantized VRAM requirements, context windows, licenses and hardware fit.',
  url: `${SITE.url}/models`,
  license: 'https://creativecommons.org/licenses/by/4.0/',
  creator: { '@type': 'Organization', name: SITE.name },
});

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE.url}${item.path}`,
  })),
});

export const productJsonLd = (opts: {
  name: string;
  description: string;
  price: number;
  url: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: opts.name,
  description: opts.description,
  brand: { '@type': 'Brand', name: SITE.name },
  offers: {
    '@type': 'Offer',
    price: opts.price.toFixed(2),
    priceCurrency: 'USD',
    availability: 'https://schema.org/PreOrder',
    url: opts.url,
  },
});
