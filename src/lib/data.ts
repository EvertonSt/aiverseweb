import { z } from 'zod';
import modelsJson from '../content/models.json';
import toolsJson from '../content/tools.json';
import tiersJson from '../content/gpu-tiers.json';
import glossaryJson from '../content/glossary.json';

export const LS = z.object({ en: z.string().min(1), pt: z.string().min(1) });
export type Localized = z.infer<typeof LS>;

export const TASKS = ['chat', 'code', 'reasoning', 'vision', 'image', 'audio', 'embed'] as const;
export type Task = (typeof TASKS)[number];

const ModelSchema = z.object({
  id: z.string(),
  name: z.string(),
  family: z.string(),
  paramsB: z.number().nonnegative(),
  ctx: z.number().int().nonnegative(),
  license: z.string(),
  tasks: z.array(z.enum(TASKS)).min(1),
  vramQ4: z.number().positive(),
  desc: LS,
  tags: z.array(z.string()).min(1),
  hf: z.string().url(),
  released: z.string().regex(/^\d{4}-\d{2}$/),
  recommended: z.boolean().optional(),
});

const ToolSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(['runtime', 'ui', 'workflow', 'rag', 'audio']),
  platforms: z.array(z.string()).min(1),
  price: z.enum(['oss', 'free', 'freemium']),
  desc: LS,
  url: z.string().url(),
  featured: z.boolean().optional(),
});

const TierSchema = z.object({
  id: z.string(),
  name: LS,
  costUSD: z.string(),
  vram: z.string(),
  runs: LS,
  pros: LS,
  cons: LS,
  gpuQuery: z.string(),
  featured: z.boolean().optional(),
});

const GlossarySchema = z.object({
  id: z.string(),
  term: z.string(),
  cat: z.string(),
  def: LS,
});

export type Model = z.infer<typeof ModelSchema>;
export type Tool = z.infer<typeof ToolSchema>;
export type Tier = z.infer<typeof TierSchema>;
export type GlossaryItem = z.infer<typeof GlossarySchema>;

export const MODELS: Model[] = z.array(ModelSchema).parse(modelsJson);
export const TOOLS: Tool[] = z.array(ToolSchema).parse(toolsJson);
export const TIERS: Tier[] = z.array(TierSchema).parse(tiersJson);
export const GLOSSARY: GlossaryItem[] = z.array(GlossarySchema).parse(glossaryJson);

export const ls = (value: Localized, locale: 'en' | 'pt'): string => value[locale];

export const TASK_LABELS: Record<Task, Localized> = {
  chat: { en: 'Chat', pt: 'Chat' },
  code: { en: 'Code', pt: 'Código' },
  reasoning: { en: 'Reasoning', pt: 'Raciocínio' },
  vision: { en: 'Vision', pt: 'Visão' },
  image: { en: 'Image gen', pt: 'Geração de imagem' },
  audio: { en: 'Audio', pt: 'Áudio' },
  embed: { en: 'Embeddings', pt: 'Embeddings' },
};
