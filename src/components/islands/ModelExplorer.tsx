import { useEffect, useMemo, useState } from 'react';

export interface ModelLite {
  id: string;
  name: string;
  family: string;
  paramsB: number;
  ctx: number;
  license: string;
  tasks: string[];
  vramQ4: number;
  desc: string;
  tags: string[];
  hf: string;
  recommended: boolean;
}

interface Props {
  models: ModelLite[];
  labels: {
    search: string;
    allTasks: string;
    maxVram: string;
    anyGpu: string;
    licenseOnly: string;
    results: string;
    none: string;
    params: string;
    ctx: string;
    license: string;
    tasks: string;
    rec: string;
    hf: string;
    fits: string;
    heavy: string;
    quantNote: string;
  };
  taskLabels: Record<string, string>;
}

const PERMISSIVE = /(^MIT\b|Apache-2\.0|OpenRAIL)/;
const BUCKETS = [0, 6, 8, 12, 16, 24, 48];
const TASKS = ['chat', 'code', 'reasoning', 'vision', 'image', 'audio', 'embed'];

export default function ModelExplorer({ models, labels, taskLabels }: Props) {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [task, setTask] = useState('all');
  const [bucket, setBucket] = useState(0);
  const [permissiveOnly, setPermissiveOnly] = useState(false);

  useEffect(() => {
    document.querySelector('[data-models-static]')?.remove();
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return models
      .filter((m) => (task === 'all' ? true : m.tasks.includes(task)))
      .filter((m) => (bucket === 0 ? true : m.vramQ4 <= bucket))
      .filter((m) => (permissiveOnly ? PERMISSIVE.test(m.license) : true))
      .filter((m) =>
        q === ''
          ? true
          : [m.name, m.family, m.desc, ...m.tags].join(' ').toLowerCase().includes(q),
      )
      .sort((a, b) => a.paramsB - b.paramsB);
  }, [models, query, task, bucket, permissiveOnly]);

  if (!mounted) return null;

  return (
    <div>
      <div className="rounded-3xl bg-surface p-5 shadow-card ring-1 ring-line md:p-6">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <label className="relative">
            <span className="sr-only">{labels.search}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.search}
              className="h-12 w-full rounded-2xl bg-sunken pl-11 pr-4 text-ink outline-none ring-1 ring-line placeholder:text-muted focus:ring-2 focus:ring-accent"
            />
          </label>

          <select
            value={task}
            onChange={(e) => setTask(e.target.value)}
            aria-label={labels.allTasks}
            className="h-12 rounded-2xl bg-sunken px-4 text-sm font-semibold text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">{labels.allTasks}</option>
            {TASKS.map((t) => (
              <option key={t} value={t}>
                {taskLabels[t] ?? t}
              </option>
            ))}
          </select>

          <select
            value={bucket}
            onChange={(e) => setBucket(Number(e.target.value))}
            aria-label={labels.maxVram}
            className="h-12 rounded-2xl bg-sunken px-4 text-sm font-semibold text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
          >
            <option value={0}>{labels.anyGpu}</option>
            {BUCKETS.slice(1).map((b) => (
              <option key={b} value={b}>
                ≤ {b} GB
              </option>
            ))}
          </select>
        </div>

        <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-muted">
          <input
            type="checkbox"
            checked={permissiveOnly}
            onChange={(e) => setPermissiveOnly(e.target.checked)}
            className="switch"
          />
          {labels.licenseOnly}
        </label>

        <p className="mt-4 border-t border-line pt-4 text-sm text-muted" aria-live="polite">
          <span className="font-bold text-ink">{filtered.length}</span> {labels.results}
          <span className="ml-2 text-xs">· {labels.quantNote}</span>
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-sunken p-10 text-center text-muted">{labels.none}</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => {
            const fits = bucket > 0 ? m.vramQ4 <= bucket : true;
            return (
              <article
                key={m.id}
                id={m.id}
                className="flex scroll-mt-24 flex-col rounded-3xl bg-surface p-6 shadow-card ring-1 ring-line transition-shadow hover:shadow-pop"
              >
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{m.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">{m.family}</p>
                  </div>
                  {m.recommended && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-accent-ink">
                      ★ {labels.rec}
                    </span>
                  )}
                </header>

                <p className="mt-3 text-sm leading-relaxed text-muted">{m.desc}</p>

                <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-sunken px-2 py-2.5">
                    <dt className="text-[0.65rem] uppercase tracking-wide text-muted">{labels.params}</dt>
                    <dd className="font-mono text-sm font-bold text-ink">{m.paramsB}B</dd>
                  </div>
                  <div className="rounded-xl bg-sunken px-2 py-2.5">
                    <dt className="text-[0.65rem] uppercase tracking-wide text-muted">{labels.ctx}</dt>
                    <dd className="font-mono text-sm font-bold text-ink">
                      {m.ctx === 0 ? '—' : `${Math.round(m.ctx / 1024)}k`}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-sunken px-2 py-2.5">
                    <dt className="text-[0.65rem] uppercase tracking-wide text-muted">VRAM</dt>
                    <dd className={`font-mono text-sm font-bold ${fits ? 'text-ink' : 'text-red-500'}`}>
                      {m.vramQ4}GB
                    </dd>
                  </div>
                </dl>

                {bucket > 0 && (
                  <p className={`mt-2 text-center text-xs font-bold uppercase tracking-wide ${fits ? 'text-accent-ink' : 'text-red-500'}`}>
                    {fits ? `✓ ${labels.fits}` : `✕ ${labels.heavy}`}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.tasks.map((t) => (
                    <span key={t} className="rounded-full bg-violet-soft px-2.5 py-1 text-[0.7rem] font-bold text-violet">
                      {taskLabels[t] ?? t}
                    </span>
                  ))}
                  <span className="rounded-full bg-sunken px-2.5 py-1 text-[0.7rem] font-semibold text-muted">
                    {m.license}
                  </span>
                </div>

                <a
                  href={m.hf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-accent-strong hover:underline"
                >
                  {labels.hf}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </article>
            );
          })}
        </div>
      )}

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
