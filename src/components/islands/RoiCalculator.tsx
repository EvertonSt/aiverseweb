import { useMemo, useState } from 'react';
import type { calcRoi } from '@/i18n/ui';

type Labels = { [K in keyof (typeof calcRoi)['en']]: string };

interface Props {
  labels: Labels;
  locale: 'en' | 'pt';
  hwPicks: { label: string; cost: number; query: string; href: string }[];
  ctaHref: string;
}

const SUBS = [
  { id: 'chatgpt', label: 'ChatGPT Plus', price: 20 },
  { id: 'claude', label: 'Claude Pro', price: 20 },
  { id: 'gemini', label: 'Gemini Advanced', price: 19.99 },
  { id: 'midjourney', label: 'Midjourney', price: 10 },
  { id: 'perplexity', label: 'Perplexity Pro', price: 20 },
  { id: 'copilot', label: 'GitHub Copilot', price: 10 },
];

const money = (v: number, locale: 'en' | 'pt') =>
  new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: v % 1 === 0 ? 0 : 2,
  }).format(v);

export default function RoiCalculator({ labels, locale, hwPicks, ctaHref }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set(['chatgpt', 'claude']));
  const [custom, setCustom] = useState(0);
  const [hwCost, setHwCost] = useState(800);
  const [energy, setEnergy] = useState(false);

  const monthly = useMemo(() => {
    const subs = SUBS.filter((s) => selected.has(s.id)).reduce((sum, s) => sum + s.price, 0);
    return subs + custom + (energy ? 1.5 : 0);
  }, [selected, custom, energy]);

  const breakEvenMonths = monthly > 0 ? hwCost / monthly : Infinity;
  const breakEvenDate = useMemo(() => {
    if (!Number.isFinite(breakEvenMonths)) return null;
    const d = new Date();
    d.setMonth(d.getMonth() + Math.ceil(breakEvenMonths));
    return new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
      month: 'long',
      year: 'numeric',
    }).format(d);
  }, [breakEvenMonths, locale]);

  const threeYearSavings = monthly * 36 - hwCost;

  const toggleSub = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-8 rounded-3xl bg-surface p-6 shadow-card ring-1 ring-line md:p-8">
        <fieldset>
          <legend className="font-display text-title font-bold text-ink">{labels.subs}</legend>
          <p className="mt-1 text-sm text-muted">{labels.subsHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SUBS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSub(s.id)}
                aria-pressed={selected.has(s.id)}
                className={`h-11 rounded-full px-4 text-sm font-semibold transition-all ${
                  selected.has(s.id)
                    ? 'bg-accent text-[oklch(0.18_0.03_240)]'
                    : 'bg-sunken text-muted ring-1 ring-line hover:text-ink'
                }`}
              >
                {s.label} · {money(s.price, locale)}
              </button>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-3 text-sm font-medium text-muted">
            {labels.custom}
            <input
              type="number"
              min={0}
              value={custom || ''}
              onChange={(e) => setCustom(Math.max(0, Number(e.target.value) || 0))}
              className="h-11 w-28 rounded-xl bg-sunken px-3 font-mono text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
            />
            /mo
          </label>
        </fieldset>

        <fieldset>
          <legend className="font-display text-title font-bold text-ink">{labels.hw}</legend>
          <p className="mt-1 text-sm text-muted">{labels.hwHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {hwPicks.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setHwCost(p.cost)}
                aria-pressed={hwCost === p.cost}
                className={`h-11 rounded-full px-4 text-sm font-semibold transition-all ${
                  hwCost === p.cost
                    ? 'bg-violet text-white'
                    : 'bg-sunken text-muted ring-1 ring-line hover:text-ink'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-3 text-sm font-medium text-muted">
            $
            <input
              type="number"
              min={0}
              value={hwCost || ''}
              onChange={(e) => setHwCost(Math.max(0, Number(e.target.value) || 0))}
              className="h-11 w-28 rounded-xl bg-sunken px-3 font-mono text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-sm text-muted">
            <input type="checkbox" checked={energy} onChange={(e) => setEnergy(e.target.checked)} className="switch" />
            {labels.energy}
          </label>
        </fieldset>
      </div>

      <aside className="h-fit rounded-3xl bg-ink p-7 text-bg shadow-pop lg:sticky lg:top-24" aria-live="polite">
        <h3 className="text-xs font-bold uppercase tracking-widest opacity-70">{labels.monthly}</h3>
        <p className="mt-1 font-display text-4xl font-bold tabular-nums">{money(monthly, locale)}</p>

        <div className="mt-6 border-t border-current/20 pt-5">
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-70">{labels.breakEven}</h3>
          {Number.isFinite(breakEvenMonths) ? (
            <>
              <p className="mt-1 font-display text-4xl font-bold tabular-nums">
                {breakEvenMonths < 1 ? '<1' : Math.round(breakEvenMonths)}
                <span className="ml-2 text-lg">{labels.months}</span>
              </p>
              <p className="text-sm opacity-80">{breakEvenDate}</p>
            </>
          ) : (
            <p className="mt-2 text-sm opacity-80">{labels.never}</p>
          )}
        </div>

        <div className="mt-6 border-t border-current/20 pt-5">
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-70">{labels.threeYear}</h3>
          <p className={`mt-1 font-display text-3xl font-bold tabular-nums ${threeYearSavings >= 0 ? 'text-accent' : ''}`}>
            {threeYearSavings >= 0 ? '' : '−'}
            {money(Math.abs(threeYearSavings), locale)}
          </p>
        </div>

        <a
          href={ctaHref}
          className="mt-7 flex h-12 w-full items-center justify-center rounded-full bg-accent font-bold text-[oklch(0.18_0.03_240)] transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
        >
          {labels.cta}
        </a>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-widest opacity-70">{labels.affiliate}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {hwPicks.slice(0, 3).map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="rounded-full bg-current/10 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-accent hover:text-[oklch(0.18_0.03_240)]"
              >
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </aside>

      <style>{`
        .switch {
          appearance: none; width: 2.6rem; height: 1.55rem; border-radius: 999px;
          background: var(--line); position: relative; cursor: pointer; flex-shrink: 0;
          transition: background-color .2s ease;
        }
        .switch::after {
          content: ''; position: absolute; top: .18rem; left: .18rem; width: 1.2rem; height: 1.2rem;
          border-radius: 999px; background: var(--surface); box-shadow: 0 1px 3px oklch(0 0 0 / .3);
          transition: transform .2s var(--ease-expo);
        }
        .switch:checked { background: var(--accent); }
        .switch:checked::after { transform: translateX(1.05rem); }
      `}</style>
    </div>
  );
}
