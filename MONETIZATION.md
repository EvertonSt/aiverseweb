# MONETIZATION.md — how AIVerseWeb becomes income

Philosophy: **monetize the audience's trust, never their attention against them.**
Every mechanism below is wired into the codebase and degrades gracefully to a
clean, non-monetized state when its env var is empty.

## Phase 0 — already wired (launch day)

| Mechanism | Where | Activation |
| --- | --- | --- |
| **Affiliate links** | GPU tier cards, ROI calculator picks (`lib/affiliate.ts`) | Set `PUBLIC_AMAZON_TAG` (Amazon Associates) / `PUBLIC_VAST_REF` (Vast.ai). Links auto-append tags; `rel="sponsored"` everywhere. |
| **Newsletter** | `/newsletter`, home CTA, every guide footer | Set `PUBLIC_BUTTONDOWN_API_KEY` (Buttondown). Free tier to ~2k subs. |
| **Digital product** | `/playbook` sales page | Set `PUBLIC_GUMROAD_PLAYBOOK` (Gumroad/Lemon Squeezy). Price point $29, launch discount for subscribers. |
| **Support buttons** | Footer, About | `PUBLIC_KOFI` → Ko-fi / GitHub Sponsors. |
| **Ad slots** | `<AdSlot>` components (models footer, guides footer, local-ai mid) | Consent-gated (`marketing` category) + dev-only placeholders. Connect [EthicalAds](https://ethicalads.io) (privacy-friendly, dev-audience) when traffic > ~50k views/mo. |

**Revenue math at small scale:** 10k monthly visits × 2% hardware-link CTR ×
$12 avg affiliate commission ≈ **$2,400/mo** — before ads or product. The ROI
calculator is the highest-intent surface on the internet for GPU affiliates:
people arrive pre-convinced they should buy hardware.

## Phase 1 — first 1,000 subscribers (months 1–6)

- **Weekly sponsorship slot in The Signal.** One sponsor, clearly labeled,
  $150–400/send at 1k–5k list size (industry norm: $25–50 CPM on niche dev lists).
- **Playbook v2 pricing test.** Bundle tiers: book ($29) → book + config vault
  ($49) → book + 30-min setup call ($149). Calls convert and validate a
  consulting lane.

## Phase 2 — authority flywheel (months 6–18)

- **Sponsored model/tool reviews.** Flat-fee, editorial-independence clause in
  the About page ("we buy the hardware we review when we can; sponsored work is
  labeled and never changes the ROI math").
- **Local-AI consultant directory.** Builders pay $25/mo for a listing;
  households/companies hire them. Take-rate marketplace, zero inventory.
  Natural fit: the Stack Builder quiz is the lead-gen funnel.
- **Job board.** "Companies hiring for self-hosted AI" — $199/post, 30 days.

## Phase 3 — products & data (year 2+)

- **Playbook expansions** as separate SKUs: *Fine-tuning on one GPU*, *The
  Family Server Kit*, *Local RAG for Law Firms* (verticals pay 3–5× generic).
- **Dataset/API access**: the model directory is a clean, bilingual, licensed
  (CC-BY per `datasetJsonLd`) dataset — offer a JSON feed for tool builders.
- **Community tier**: $8/mo private Discord with monthly "rig clinic" calls.

## Guardrails (non-negotiable)

1. Affiliate links never alter rankings, VRAM numbers or the calculators' math.
2. Every monetized surface carries `Disclosure` (already wired).
3. Ads are consent-gated and never inside calculators or quiz flows.
4. Sponsored content is labeled in the title area, not a footnote.

## KPIs to instrument (when analytics consent exists)

- ROI calculator completions → hardware affiliate CTR (the money funnel)
- Quiz completions with share-link copies (virality coefficient)
- Newsletter conversion rate from guide footers (target 2–4%)
- `/playbook` view → checkout click rate (target 5%+)
