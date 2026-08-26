export type Locale = 'en' | 'pt';

const localeTags: Record<Locale, string> = { en: 'en-US', pt: 'pt-BR' };

export function fmtDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function fmtMoney(value: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function fmtNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTags[locale]).format(value);
}

export function fmtBytesGB(value: number, locale: Locale): string {
  return `${new Intl.NumberFormat(localeTags[locale], { maximumFractionDigits: 1 }).format(value)} GB`;
}
