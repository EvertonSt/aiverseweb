const AMAZON_TAG: string = import.meta.env.PUBLIC_AMAZON_TAG ?? '';
const VAST_REF: string = import.meta.env.PUBLIC_VAST_REF ?? '';
const KOFI: string = import.meta.env.PUBLIC_KOFI ?? 'aiverseweb';
const GUMROAD: string = import.meta.env.PUBLIC_GUMROAD_PLAYBOOK ?? 'https://aiverseweb.gumroad.com/l/playbook';

function withTag(url: string, key: string, value: string): string {
  return value ? `${url}${url.includes('?') ? '&' : '?'}${key}=${encodeURIComponent(value)}` : url;
}

export const amazonSearch = (query: string): string =>
  withTag(`https://www.amazon.com/s?k=${encodeURIComponent(query)}`, 'tag', AMAZON_TAG);

export const neweggSearch = (query: string): string =>
  withTag(`https://www.newegg.com/p/pl?d=${encodeURIComponent(query)}`, 'cm_sp', AMAZON_TAG);

export const vastai = (): string =>
  withTag('https://vast.ai', 'ref', VAST_REF);

export const kofi = (): string => `https://ko-fi.com/${KOFI}`;

export const playbookUrl = (): string => GUMROAD;
