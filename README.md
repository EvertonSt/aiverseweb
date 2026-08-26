# AIVerseWeb

**The local-first AI destination.** Bilingual (EN + pt-BR), dark/light, content-platform
built with Astro 5 + TypeScript strict + Tailwind CSS 4 + React 19 islands.

> "Own your intelligence, not a subscription."

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (TS + .astro diagnostics)
npm run build      # static build -> dist/
npm run index      # pagefind search index (run after build)
npm run preview    # serve dist/ (search works after `index`)
```

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 5 (i18n routing: EN at `/`, PT at `/pt/`) |
| Language | TypeScript `strict` + `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS 4, semantic tokens via `@theme inline` (dual theme, `.dark` class) |
| Islands | React 19 — explorer, calculators, quiz, palette, newsletter, theme toggle |
| Content | Zod-validated JSON (models/tools/tiers/glossary) + MDX collections (guides/news) |
| Search | Pagefind static index + ⌘K command palette |
| Feeds | RSS (EN + PT) |
| Fonts | Space Grotesk (display) · Inter (UI) · JetBrains Mono (code) |

## Routes

`/` · `/local-ai` (flagship hub + ROI calculator) · `/models` (+ explorer) ·
`/tools/vram` · `/stack-builder` · `/guides/[slug]` · `/news` (+ RSS) · `/glossary` ·
`/playbook` (digital product) · `/newsletter` · `/about` · `/privacy` — each with a
full `/pt/` mirror, hreflang pairs and localized sitemap entries.

## Monetization (wired from day one)

See **MONETIZATION.md**. Affiliate builder: `src/lib/affiliate.ts` (tags via
`PUBLIC_AMAZON_TAG`, `PUBLIC_VAST_REF`, `PUBLIC_KOFI`, `PUBLIC_GUMROAD_PLAYBOOK`
env vars — all optional, links degrade to clean URLs without them).
Disclosure component is mandatory on any monetized surface; ad slots are
consent-gated placeholders (`<AdSlot>`).

## Content editing

See **CONTENT.md** — where every price, model, tool, tier, guide and news item
lives, plus the bilingual authoring workflow and the list of placeholder values
to replace before launch.
