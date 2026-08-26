import { useState, type FormEvent } from 'react';

interface Props {
  strings: {
    placeholder: string;
    button: string;
    success: string;
    error: string;
    disclaimer: string;
  };
}

export default function NewsletterForm({ strings }: Props) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [note, setNote] = useState('');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if ((data.get('company') as string)?.trim()) return;
    const email = (data.get('email') as string)?.trim() ?? '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error');
      return;
    }
    setState('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = (await res.json()) as { ok?: boolean; stub?: boolean };
      if (!res.ok || !json.ok) throw new Error('failed');
      setNote(json.stub ? '(demo mode — connect your provider in env)' : '');
      setState('done');
      form.reset();
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div className="rounded-2xl bg-accent-soft px-6 py-5 text-center" role="status">
        <p className="font-semibold text-accent-ink">{strings.success}</p>
        {note && <p className="mt-1 text-xs text-muted">{note}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={(e) => void submit(e)} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">{strings.placeholder}</span>
          <input
            type="email"
            name="email"
            required
            placeholder={strings.placeholder}
            autoComplete="email"
            className="h-13 w-full rounded-full bg-surface px-6 text-base text-ink ring-1 ring-line outline-none transition-shadow placeholder:text-muted focus:ring-2 focus:ring-accent"
          />
        </label>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="h-13 shrink-0 rounded-full bg-accent px-8 font-bold text-[oklch(0.18_0.03_240)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong disabled:opacity-60"
        >
          {state === 'loading' ? '…' : strings.button}
        </button>
      </div>
      {state === 'error' && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {strings.error}
        </p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-muted">{strings.disclaimer}</p>
    </form>
  );
}
