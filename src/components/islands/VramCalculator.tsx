import { useMemo, useState } from 'react';
import type { calcVram } from '@/i18n/ui';

type Labels = { [K in keyof (typeof calcVram)['en']]: string };

interface TierLite {
  id: string;
  name: string;
  costUSD: string;
  maxGB: number;
}

interface Props {
  labels: Labels;
  tiers: TierLite[];
}

const PARAM_PRESETS = [0.6, 1.5, 4, 8, 12, 14, 24, 32, 70];
const QUANTS: { id: string; label: string; bytesPerParam: number }[] = [
  { id: 'q2', label: 'Q2_K', bytesPerParam: 0.4 },
  { id: 'q3', label: 'Q3_K_M', bytesPerParam: 0.48 },
  { id: 'q4', label: 'Q4_K_M', bytesPerParam: 0.58 },
  { id: 'q5', label: 'Q5_K_M', bytesPerParam: 0.68 },
  { id: 'q6', label: 'Q6_K', bytesPerParam: 0.8 },
  { id: 'q8', label: 'Q8_0', bytesPerParam: 1.05 },
  { id: 'fp16', label: 'FP16', bytesPerParam: 2.0 },
];
const CTXS = [2048, 4096, 8192, 16384, 32768, 65536, 131072];
const OVERHEAD_GB = 1.2;

export default function VramCalculator({ labels, tiers }: Props) {
  const [paramsB, setParamsB] = useState(8);
  const [quant, setQuant] = useState('q4');
  const [ctx, setCtx] = useState(8192);

  const result = useMemo(() => {
    const q = QUANTS.find((x) => x.id === quant) ?? QUANTS[2];
    const weights = paramsB * q.bytesPerParam;
    const kv = (ctx / 8192) * (0.5 + paramsB * 0.06);
    const total = weights + kv + OVERHEAD_GB;
    const tier = tiers.find((t) => t.maxGB >= total);
    return { weights, kv, total, tier };
  }, [paramsB, quant, ctx, tiers]);

  const selectCls =
    'h-12 w-full rounded-2xl bg-sunken px-4 text-sm font-semibold text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent';

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-6 rounded-3xl bg-surface p-6 shadow-card ring-1 ring-line md:p-8">
        <div>
          <label htmlFor="vram-params" className="font-display font-bold text-ink">
            {labels.paramsB}
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {PARAM_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setParamsB(p)}
                aria-pressed={paramsB === p}
                className={`h-10 rounded-full px-4 font-mono text-sm font-bold transition-all ${
                  paramsB === p
                    ? 'bg-accent text-[oklch(0.18_0.03_240)]'
                    : 'bg-sunken text-muted ring-1 ring-line hover:text-ink'
                }`}
              >
                {p}B
              </button>
            ))}
          </div>
          <input
            id="vram-params"
            type="number"
            min={0.1}
            max={700}
            step={0.1}
            value={paramsB}
            onChange={(e) => setParamsB(Math.max(0.1, Number(e.target.value) || 0.1))}
            className="mt-3 h-11 w-full rounded-xl bg-sunken px-4 font-mono text-sm text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="vram-quant" className="font-display font-bold text-ink">
              {labels.quant}
            </label>
            <select id="vram-quant" value={quant} onChange={(e) => setQuant(e.target.value)} className={`mt-3 ${selectCls}`}>
              {QUANTS.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="vram-ctx" className="font-display font-bold text-ink">
              {labels.ctx}
            </label>
            <select id="vram-ctx" value={ctx} onChange={(e) => setCtx(Number(e.target.value))} className={`mt-3 ${selectCls}`}>
              {CTXS.map((c) => (
                <option key={c} value={c}>
                  {c.toLocaleString()} {labels.tokens}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <aside className="h-fit rounded-3xl bg-ink p-7 text-bg shadow-pop lg:sticky lg:top-24" aria-live="polite">
        <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] opacity-70">{labels.total}</h3>
        <p className="mt-2 font-display text-5xl font-bold tabular-nums">
          {result.total.toFixed(1)}
          <span className="ml-1 text-xl">{labels.gb}</span>
        </p>

        <dl className="mt-6 space-y-2 border-t border-current/20 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="opacity-70">{labels.weights}</dt>
            <dd className="font-mono font-bold">{result.weights.toFixed(1)} GB</dd>
          </div>
          <div className="flex justify-between">
            <dt className="opacity-70">{labels.kvCache}</dt>
            <dd className="font-mono font-bold">{result.kv.toFixed(1)} GB</dd>
          </div>
          <div className="flex justify-between">
            <dt className="opacity-70">{labels.overhead}</dt>
            <dd className="font-mono font-bold">{OVERHEAD_GB.toFixed(1)} GB</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-current/20 pt-5">
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">{labels.tier}</h4>
          {result.tier ? (
            <>
              <p className="mt-2 font-display text-lg font-bold">{result.tier.name}</p>
              <p className="text-sm opacity-80">{result.tier.costUSD}</p>
              <p className={`mt-3 rounded-xl px-4 py-3 text-xs leading-relaxed ${result.total <= result.tier.maxGB * 0.85 ? 'bg-accent/20' : 'bg-current/10'}`}>
                {result.total <= result.tier.maxGB * 0.85 ? labels.ok : labels.warn}
              </p>
            </>
          ) : (
            <p className="mt-2 rounded-xl bg-red-500/20 px-4 py-3 text-xs leading-relaxed">{labels.warn}</p>
          )}
        </div>
      </aside>
    </div>
  );
}
