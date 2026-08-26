# Content guide — AIVerseWeb

## Where everything lives

| Content | File | Notes |
| --- | --- | --- |
| Models (38) | `src/content/models.json` | `vramQ4` = GB at Q4_K_M incl. ~1GB ctx. `desc` bilingual. `recommended` = editor's pick. |
| Tools (12) | `src/content/tools.json` | category: runtime/ui/workflow/rag/audio · price: oss/free/freemium |
| Hardware tiers (5) | `src/content/gpu-tiers.json` | `pros`/`cons` are single strings, bullets separated by `•`/newlines |
| Glossary (32) | `src/content/glossary.json` | `cat` groups the page sections |
| Guides | `src/content/guides/{en,pt}/*.mdx` | frontmatter: title, description, pubDate, minutes, tags, locale, draft |
| News | `src/content/news/{en,pt}/*.mdx` | + `category`: models/hardware/tools/research/policy |
| UI strings | `src/i18n/ui.ts` | typed dictionaries; PT must mirror EN keys (`typeof en`) |
| Contacts/socials | `src/lib/site.ts` | |
| Affiliate tags | env vars (see README) | empty = clean non-monetized links |

## Bilingual workflow

- **Data collections**: one file, `Localized = { en, pt }` fields. Both languages required by Zod — the build fails if a translation is missing.
- **Editorial (guides/news)**: same slug in both `en/` and `pt/` folders. `draft: true` hides from listings and routes. Current state: EN published, PT stubs drafted (`draft: true`) — translate by editing the stub, flipping `draft` to `false`.
- **UI strings**: add the key to `en`, then mirror in `pt` (TypeScript enforces the shape).

## ⚠️ Placeholders to replace before launch

1. **Domain** — `astro.config.mjs` (`site`) and `src/lib/site.ts` assume `aiverseweb.com`.
2. **Affiliate tags** — `PUBLIC_AMAZON_TAG`, `PUBLIC_VAST_REF`, `PUBLIC_KOFI`, `PUBLIC_GUMROAD_PLAYBOOK`.
3. **Newsletter provider** — set `PUBLIC_BUTTONDOWN_API_KEY` to make `/api/newsletter` real (Buttondown API). Without it the form runs in demo mode and says so.
4. **Playbook checkout** — `PUBLIC_GUMROAD_PLAYBOOK` (or Lemon Squeezy) → the `/playbook` CTA.
5. **Social links** — `src/lib/site.ts` GitHub org is a placeholder.
6. **News items** — the six launch entries are *illustrative editorial summaries* written for structure/tone. Replace with your own curation before going live; dates and claims should be verified against primary sources.
7. **Model VRAM numbers** — community heuristics (0.58GB/B @ Q4_K_M + KV estimate). Spot-check against real GGUF files as models update, and bump `released` dates.

## Adding a model (checklist)

```json
{
  "id": "kebab-case-id",          // used as anchor /models#id
  "name": "Family Size",
  "family": "Family",
  "paramsB": 8,                    // billions
  "ctx": 32768,                    // tokens (0 for image/audio models)
  "license": "Apache-2.0",         // exact SPDX-ish label shown to users
  "tasks": ["chat"],               // chat|code|reasoning|vision|image|audio|embed
  "vramQ4": 5.8,                   // GB @ Q4_K_M
  "desc": { "en": "…", "pt": "…" },
  "tags": ["…"],
  "hf": "https://huggingface.co/org/repo",
  "released": "YYYY-MM"
}
```

Then: does it deserve `recommended: true`? Max ~8 picks to keep the home teaser meaningful.
