import { useEffect, useState } from 'react';

type Lang = 'en' | 'pt';

interface Props {
  locale: Lang;
  labels: {
    start: string;
    step: (n: number, total: number) => string;
    back: string;
    next: string;
    share: string;
    copied: string;
    redo: string;
    resultTitle: string;
    runtime: string;
    ui: string;
    models: string;
    extras: string;
    why: string;
  };
}

const L = {
  en: {
    q1: 'What will you use AI for most?',
    q1o: [
      { v: 'chat', label: 'Chat, writing & research' },
      { v: 'code', label: 'Coding' },
      { v: 'images', label: 'Images & creative' },
      { v: 'mixed', label: 'A bit of everything' },
    ],
    q2: 'What hardware do you have (or plan to buy)?',
    q2o: [
      { v: 'cpu', label: 'Just my computer (no GPU)' },
      { v: 'gpu12', label: 'A 12GB GPU (e.g. RTX 3060)' },
      { v: 'gpu24', label: 'A 24GB GPU (e.g. RTX 3090/4090)' },
      { v: 'mac', label: 'Apple Silicon Mac (16GB+ unified)' },
    ],
    q3: 'What matters most?',
    q3o: [
      { v: 'privacy', label: 'Maximum privacy — nothing leaves home' },
      { v: 'simple', label: 'Simplicity — just make it work' },
      { v: 'power', label: 'Power — squeeze every drop' },
    ],
    q4: 'How technical are you?',
    q4o: [
      { v: 'new', label: 'New to all this' },
      { v: 'dev', label: 'Developer / comfortable with terminals' },
    ],
    result: {
      chat_cpu: {
        runtime: 'Ollama',
        ui: 'Open WebUI (Docker) or the Ollama app',
        models: 'Qwen3 4B (daily) · Llama 3.2 3B (light)',
        extras: 'whisper.cpp for transcription · BGE-M3 for doc search',
        why: 'CPU-friendly sizes with real quality; the UI adds history and document chat.',
      },
      chat_gpu12: {
        runtime: 'Ollama or LM Studio',
        ui: 'Open WebUI',
        models: 'Qwen3 8B (daily) · Gemma 3 12B (vision+writing) · DeepSeek-R1 7B (thinking)',
        extras: 'BGE-M3 embeddings · SDXL when you feel creative',
        why: '12GB is the classic entry: 8B flies, 12B fits at Q4, reasoning stays local.',
      },
      chat_gpu24: {
        runtime: 'Ollama (llama.cpp backend)',
        ui: 'Open WebUI',
        models: 'Qwen3 30B-A3B (daily driver) · DeepSeek-R1 32B (hard problems) · FLUX.1-schnell (images)',
        extras: 'vLLM if you serve the household · fine-tune with QLoRA',
        why: '24GB unlocks the MoE sweet spot: near-frontier quality fully offline.',
      },
      chat_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'LM Studio',
        models: 'Qwen3 14B or 32B depending on unified memory · Gemma 3 12B',
        extras: 'Whisper large-v3 runs beautifully · MLX variants for extra speed',
        why: 'Unified memory loads models PCs cannot; silent and efficient.',
      },
      code_cpu: {
        runtime: 'Ollama',
        ui: 'Continue.dev in VS Code',
        models: 'Qwen3 4B (autocomplete) · Phi-4-mini (chat)',
        extras: 'tabby or Continue local index for repo context',
        why: 'Small coder models are enough for autocomplete; privacy in your editor.',
      },
      code_gpu12: {
        runtime: 'Ollama',
        ui: 'Continue.dev / Open WebUI',
        models: 'Qwen2.5-Coder family via Qwen3 8B · DeepSeek-Coder-V2 Lite (16B MoE, tight fit)',
        extras: 'BGE-M3 for codebase RAG',
        why: 'Fill-in-the-middle coders shine with 12GB; keep embeddings alongside.',
      },
      code_gpu24: {
        runtime: 'vLLM or Ollama',
        ui: 'Continue.dev + Open WebUI',
        models: 'Qwen3 32B · Codestral-class via Qwen3 coder variants · QwQ 32B for architecture reasoning',
        extras: 'Self-hosted copilot: one GPU, whole team',
        why: '24GB serves IDE-grade models with long context for the whole team.',
      },
      code_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'Continue.dev',
        models: 'Qwen3 14B+ · DeepSeek-R1 14B for algorithmic thinking',
        extras: 'LM Studio server for OpenAI-compatible tooling',
        why: 'Silent local copilot with unified-memory headroom.',
      },
      images_cpu: {
        runtime: 'ComfyUI (CPU mode — slow)',
        ui: 'ComfyUI graph',
        models: 'SD 1.5 (4GB) while you save for a GPU',
        extras: 'Upscale with ncnn binaries',
        why: 'Possible, painful, honest. The gateway drug to your first GPU.',
      },
      images_gpu12: {
        runtime: 'ComfyUI',
        ui: 'ComfyUI (+ Invoke for studio work)',
        models: 'SDXL (7GB) · FLUX.1-schnell NF4 (tight but real)',
        extras: 'LoRA stack for styles · ControlNet',
        why: '12GB is the SDXL standard and FLUX-schnell becomes possible with quants.',
      },
      images_gpu24: {
        runtime: 'ComfyUI',
        ui: 'ComfyUI',
        models: 'FLUX.1-schnell full · SDXL + hi-res pipelines',
        extras: 'Video experiments (SVD) · training your own LoRAs',
        why: '24GB = full FLUX, video experiments and LoRA training.',
      },
      images_mac: {
        runtime: 'ComfyUI (mps) or Draw Things',
        ui: 'Draw Things (native, easy)',
        models: 'SDXL · FLUX schnell NF4 on 32GB+',
        extras: 'CoreML-converted checkpoints for speed',
        why: 'Native apps make Mac image gen pleasant; NVIDIA still wins raw speed.',
      },
      mixed_cpu: {
        runtime: 'Ollama',
        ui: 'Open WebUI',
        models: 'Qwen3 4B (daily) · Kokoro TTS · whisper.cpp',
        extras: 'AnythingLLM for documents',
        why: 'One runtime, four abilities, zero dollars.',
      },
      mixed_gpu12: {
        runtime: 'Ollama + ComfyUI',
        ui: 'Open WebUI + ComfyUI',
        models: 'Qwen3 8B · SDXL · Whisper large-v3',
        extras: 'BGE-M3 RAG · Kokoro voice',
        why: 'The full local suite on the classic budget card.',
      },
      mixed_gpu24: {
        runtime: 'Ollama + ComfyUI (+vLLM when sharing)',
        ui: 'Open WebUI + ComfyUI',
        models: 'Qwen3 30B-A3B · FLUX.1-schnell · Whisper · R1-Distill 32B',
        extras: 'Household server with accounts (see guide)',
        why: 'This is the "never pay for AI again" configuration.',
      },
      mixed_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'LM Studio + Draw Things',
        models: 'Qwen3 32B (if 48GB+) else 14B · FLUX NF4 · Whisper',
        extras: 'Everything one cable away',
        why: 'The quiet all-rounder: chat, code, images and audio in one box.',
      },
    },
  },
  pt: {
    q1: 'Para que você mais usaria IA?',
    q1o: [
      { v: 'chat', label: 'Chat, escrita e pesquisa' },
      { v: 'code', label: 'Programação' },
      { v: 'images', label: 'Imagens & criatividade' },
      { v: 'mixed', label: 'Um pouco de tudo' },
    ],
    q2: 'Que hardware você tem (ou pretende comprar)?',
    q2o: [
      { v: 'cpu', label: 'Só meu computador (sem GPU)' },
      { v: 'gpu12', label: 'GPU 12GB (ex.: RTX 3060)' },
      { v: 'gpu24', label: 'GPU 24GB (ex.: RTX 3090/4090)' },
      { v: 'mac', label: 'Mac Apple Silicon (16GB+ unificada)' },
    ],
    q3: 'O que importa mais?',
    q3o: [
      { v: 'privacy', label: 'Privacidade máxima — nada sai de casa' },
      { v: 'simple', label: 'Simplicidade — só fazer funcionar' },
      { v: 'power', label: 'Potência — extrair até a última gota' },
    ],
    q4: 'Quão técnico você é?',
    q4o: [
      { v: 'new', label: 'Iniciante total' },
      { v: 'dev', label: 'Dev / confortável com terminal' },
    ],
    result: {
      chat_cpu: {
        runtime: 'Ollama',
        ui: 'Open WebUI (Docker) ou o app Ollama',
        models: 'Qwen3 4B (diário) · Llama 3.2 3B (leve)',
        extras: 'whisper.cpp para transcrição · BGE-M3 para busca em docs',
        why: 'Tamanhos amigáveis à CPU com qualidade real; a UI adiciona histórico e chat com documentos.',
      },
      chat_gpu12: {
        runtime: 'Ollama ou LM Studio',
        ui: 'Open WebUI',
        models: 'Qwen3 8B (diário) · Gemma 3 12B (visão+escrita) · DeepSeek-R1 7B (raciocínio)',
        extras: 'Embeddings BGE-M3 · SDXL quando bater a criatividade',
        why: '12GB é a entrada clássica: 8B voa, 12B cabe em Q4, raciocínio fica local.',
      },
      chat_gpu24: {
        runtime: 'Ollama (backend llama.cpp)',
        ui: 'Open WebUI',
        models: 'Qwen3 30B-A3B (diário) · DeepSeek-R1 32B (problemas difíceis) · FLUX.1-schnell (imagens)',
        extras: 'vLLM se servir a casa toda · fine-tune com QLoRA',
        why: '24GB destrava o ponto doce MoE: qualidade quase de fronteira 100% offline.',
      },
      chat_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'LM Studio',
        models: 'Qwen3 14B ou 32B conforme a memória unificada · Gemma 3 12B',
        extras: 'Whisper large-v3 brilha · variantes MLX para mais velocidade',
        why: 'Memória unificada carrega modelos que PCs não carregam; silencioso e eficiente.',
      },
      code_cpu: {
        runtime: 'Ollama',
        ui: 'Continue.dev no VS Code',
        models: 'Qwen3 4B (autocomplete) · Phi-4-mini (chat)',
        extras: 'tabby ou índice local do Continue para contexto do repositório',
        why: 'Modelos de código pequenos bastam para autocomplete; privacidade no editor.',
      },
      code_gpu12: {
        runtime: 'Ollama',
        ui: 'Continue.dev / Open WebUI',
        models: 'Família Qwen2.5-Coder via Qwen3 8B · DeepSeek-Coder-V2 Lite (16B MoE, apertado)',
        extras: 'BGE-M3 para RAG do codebase',
        why: 'Coders fill-in-the-middle brilham com 12GB; deixe os embeddings juntos.',
      },
      code_gpu24: {
        runtime: 'vLLM ou Ollama',
        ui: 'Continue.dev + Open WebUI',
        models: 'Qwen3 32B · variantes coder Qwen3 · QwQ 32B para arquitetura',
        extras: 'Copilot self-hosted: uma GPU, time inteiro',
        why: '24GB serve modelos nível IDE com contexto longo para o time todo.',
      },
      code_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'Continue.dev',
        models: 'Qwen3 14B+ · DeepSeek-R1 14B para raciocínio algorítmico',
        extras: 'Servidor do LM Studio para ferramentas OpenAI-compatible',
        why: 'Copilot local silencioso com folga de memória unificada.',
      },
      images_cpu: {
        runtime: 'ComfyUI (modo CPU — lento)',
        ui: 'Grafo do ComfyUI',
        models: 'SD 1.5 (4GB) enquanto junta dinheiro para a GPU',
        extras: 'Upscale com binários ncnn',
        why: 'Possível, doloroso, honesto. A porta de entrada para a primeira GPU.',
      },
      images_gpu12: {
        runtime: 'ComfyUI',
        ui: 'ComfyUI (+ Invoke para trabalho de estúdio)',
        models: 'SDXL (7GB) · FLUX.1-schnell NF4 (apertado mas real)',
        extras: 'Pilha de LoRAs para estilos · ControlNet',
        why: '12GB é o padrão SDXL e FLUX-schnell fica possível com quants.',
      },
      images_gpu24: {
        runtime: 'ComfyUI',
        ui: 'ComfyUI',
        models: 'FLUX.1-schnell completo · SDXL + pipelines hi-res',
        extras: 'Experimentos com vídeo (SVD) · treinar suas LoRAs',
        why: '24GB = FLUX completo, vídeo e treino de LoRAs.',
      },
      images_mac: {
        runtime: 'ComfyUI (mps) ou Draw Things',
        ui: 'Draw Things (nativo, fácil)',
        models: 'SDXL · FLUX schnell NF4 em 32GB+',
        extras: 'Checkpoints convertidos para CoreML',
        why: 'Apps nativos deixam o Mac agradável para imagem; NVIDIA ainda vence em velocidade.',
      },
      mixed_cpu: {
        runtime: 'Ollama',
        ui: 'Open WebUI',
        models: 'Qwen3 4B (diário) · Kokoro TTS · whisper.cpp',
        extras: 'AnythingLLM para documentos',
        why: 'Um runtime, quatro habilidades, zero dólares.',
      },
      mixed_gpu12: {
        runtime: 'Ollama + ComfyUI',
        ui: 'Open WebUI + ComfyUI',
        models: 'Qwen3 8B · SDXL · Whisper large-v3',
        extras: 'RAG com BGE-M3 · voz com Kokoro',
        why: 'O suite local completo na placa orçamentária clássica.',
      },
      mixed_gpu24: {
        runtime: 'Ollama + ComfyUI (+vLLM ao compartilhar)',
        ui: 'Open WebUI + ComfyUI',
        models: 'Qwen3 30B-A3B · FLUX.1-schnell · Whisper · R1-Distill 32B',
        extras: 'Servidor da família com contas (veja o guia)',
        why: 'Esta é a configuração "nunca mais pague por IA".',
      },
      mixed_mac: {
        runtime: 'Ollama (Metal)',
        ui: 'LM Studio + Draw Things',
        models: 'Qwen3 32B (se 48GB+) senão 14B · FLUX NF4 · Whisper',
        extras: 'Tudo a um cabo de distância',
        why: 'O coringa silencioso: chat, código, imagem e áudio numa caixa.',
      },
    },
  },
} as const;

type UseCase = 'chat' | 'code' | 'images' | 'mixed';
type Hardware = 'cpu' | 'gpu12' | 'gpu24' | 'mac';

interface Props {
  locale: Lang;
  labels: {
    start: string;
    step: (n: number, total: number) => string;
    back: string;
    next: string;
    share: string;
    copied: string;
    redo: string;
    resultTitle: string;
    runtime: string;
    ui: string;
    models: string;
    extras: string;
    why: string;
  };
}

export default function StackBuilderQuiz({ locale, labels }: Props) {
  const t = L[locale];
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [useCase, setUseCase] = useState<UseCase | null>(null);
  const [hw, setHw] = useState<Hardware | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get('r');
    if (r && ['chat', 'code', 'images', 'mixed'].includes(r)) {
      setUseCase(r as UseCase);
      setHw('gpu12');
      setStarted(true);
      setStep(4);
    }
  }, []);

  const key = useCase && hw ? `${useCase}_${hw}` : null;
  const result = key ? t.result[key as keyof typeof t.result] : null;

  const share = async () => {
    if (!useCase) return;
    const url = `${window.location.origin}${window.location.pathname}?r=${useCase}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard denied */
    }
  };

  const optionCls = (active: boolean) =>
    `block w-full cursor-pointer rounded-2xl px-5 py-4 text-left font-semibold transition-all ${
      active
        ? 'bg-accent text-[oklch(0.18_0.03_240)] shadow-card'
        : 'bg-sunken text-ink ring-1 ring-line hover:ring-accent'
    }`;

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-surface p-8 text-center shadow-card ring-1 ring-line md:p-12">
        <p className="eyebrow mx-auto">⌘ local-first</p>
        <h2 className="mt-4 font-display text-headline font-bold text-ink">{labels.start}</h2>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-8 inline-flex h-14 items-center rounded-full bg-accent px-10 font-bold text-[oklch(0.18_0.03_240)] shadow-card transition-all hover:-translate-y-0.5 hover:bg-accent-strong"
        >
          {labels.next} →
        </button>
      </div>
    );
  }

  if (step >= 4 && result && useCase) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl bg-surface p-7 shadow-pop ring-1 ring-line md:p-9">
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-accent-ink">
            {labels.resultTitle}
          </p>
          <h2 className="mt-2 text-center font-display text-2xl font-bold text-ink">
            {useCase === 'images' ? '🎨' : '⚡'} {t.q1o.find((o) => o.v === useCase)?.label} ·{' '}
            {t.q2o.find((o) => o.v === hw)?.label}
          </h2>

          <dl className="mt-7 space-y-4">
            {[
              [labels.runtime, result.runtime],
              [labels.ui, result.ui],
              [labels.models, result.models],
              [labels.extras, result.extras],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-sunken px-5 py-4">
                <dt className="text-[0.7rem] font-bold uppercase tracking-widest text-muted">{k}</dt>
                <dd className="mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 rounded-2xl bg-accent-soft px-5 py-4 text-sm leading-relaxed text-accent-ink">
            <strong>{labels.why}:</strong> {result.why}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => void share()}
            className="h-12 rounded-full bg-accent px-7 font-bold text-[oklch(0.18_0.03_240)] transition-all hover:-translate-y-0.5"
          >
            {copied ? labels.copied : labels.share}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setUseCase(null);
              setHw(null);
            }}
            className="h-12 rounded-full px-6 font-semibold text-muted hover:text-ink"
          >
            {labels.redo}
          </button>
        </div>
      </div>
    );
  }

  const questions = [t.q1, t.q2, t.q3, t.q4];
  const options = step === 0 ? t.q1o : step === 1 ? t.q2o : step === 2 ? t.q3o : t.q4o;
  const current = step === 0 ? useCase : step === 1 ? hw : null;
  const answered = current !== null || step >= 2;

  return (
    <div className="mx-auto max-w-2xl" aria-live="polite">
      <p className="mb-4 text-center text-sm font-semibold text-muted">
        {labels.step(step + 1, 4)}
      </p>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-sunken">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-violet transition-all duration-500"
          style={{ width: `${((step + 1) / 4) * 100}%` }}
        />
      </div>

      <fieldset className="rounded-3xl bg-surface p-7 shadow-card ring-1 ring-line md:p-9">
        <legend className="sr-only">{questions[step]}</legend>
        <p className="font-display text-title font-bold text-ink">{questions[step]}</p>
        <div className="mt-6 space-y-3">
          {options.map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => {
                if (step === 0) setUseCase(o.v as UseCase);
                if (step === 1) setHw(o.v as Hardware);
              }}
              aria-pressed={current === o.v}
              className={optionCls(current === o.v)}
            >
              {o.label}
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => (step === 0 ? setStarted(false) : setStep(step - 1))}
            className="h-11 rounded-full px-5 text-sm font-semibold text-muted hover:text-ink"
          >
            ← {labels.back}
          </button>
          {step >= 2 && (
            <button
              type="button"
              disabled={!answered}
              onClick={() => setStep(step + 1)}
              className="h-11 rounded-full bg-ink px-7 text-sm font-bold text-bg transition-all hover:-translate-y-0.5 disabled:opacity-40"
            >
              {step === 3 ? labels.resultTitle : labels.next} →
            </button>
          )}
        </div>
      </fieldset>
    </div>
  );
}
