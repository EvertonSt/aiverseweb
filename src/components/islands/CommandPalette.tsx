import { useEffect, useRef, useState } from 'react';

interface Props {
  locale: 'en' | 'pt';
  strings: { placeholder: string; empty: string; error: string; hint: string };
}

interface PagefindResult {
  url?: string;
  meta?: { title?: string };
  excerpt?: string;
}

interface Pagefind {
  search: (q: string) => Promise<{ results: { data: () => Promise<PagefindResult> }[] }>;
}

export default function CommandPalette({ locale, strings }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PagefindResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const pagefind = useRef<Pagefind | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open || !query.trim()) {
      setResults([]);
      return;
    }
    let cancelled = false;
    const run = async () => {
      setStatus('loading');
      try {
        if (!pagefind.current) {
          const specifier = '/pagefind/pagefind.js';
          const mod = (await import(/* @vite-ignore */ specifier)) as unknown as Pagefind;
          pagefind.current = mod;
        }
        const res = await pagefind.current.search(query);
        const top = await Promise.all(res.results.slice(0, 8).map((r) => r.data()));
        if (!cancelled) {
          setResults(top);
          setStatus('ready');
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [query, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label={strings.placeholder}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-[oklch(0.1_0.02_258/0.6)] backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-surface shadow-pop ring-1 ring-line">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={strings.placeholder}
          className="h-14 w-full bg-transparent px-5 text-lg text-ink outline-none placeholder:text-muted"
        />
        <div className="max-h-[50vh] overflow-y-auto border-t border-line">
          {status === 'loading' && <p className="px-5 py-4 text-sm text-muted">…</p>}
          {status === 'error' && <p className="px-5 py-4 text-sm text-muted">{strings.error}</p>}
          {status === 'ready' && results.length === 0 && (
            <p className="px-5 py-4 text-sm text-muted">{strings.empty}</p>
          )}
          {results.map((r, i) => (
            <a
              key={r.url ?? i}
              href={r.url ?? '#'}
              className="block border-b border-line px-5 py-3 transition-colors last:border-0 hover:bg-sunken"
            >
              <p className="font-semibold text-ink">{r.meta?.title ?? r.url}</p>
              {r.excerpt && (
                <p
                  className="mt-1 line-clamp-2 text-sm text-muted [&_mark]:bg-accent-soft [&_mark]:text-accent-ink"
                  dangerouslySetInnerHTML={{ __html: r.excerpt ?? '' }}
                />
              )}
            </a>
          ))}
        </div>
        <p className="border-t border-line px-5 py-2 text-xs text-muted">{strings.hint}</p>
      </div>
    </div>
  );
}
