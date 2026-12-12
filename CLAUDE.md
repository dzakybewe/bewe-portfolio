# CLAUDE.md

Living document for the Dzaky Wardana portfolio. Read this before working on the project.

## Overview

Personal portfolio for **Dzaky Wardana** — mobile & web developer, Jakarta. Audience: company recruiters. Goal: prove real, shipped production work, not prototypes.

Design language: dark graphite ground, one orange accent, Bricolage Grotesque headlines with JetBrains Mono for data. See DESIGN.md.

Structure:
- `/` — single-page scroll homepage. Sections: Hero → About → Experience → Projects → Contact → Footer (being reordered in the redesign, see docs/spec.md).
- `/projects/[slug]` — dynamic case-study pages from content collection.
- `/writing/*` — removed; redirects to `/` (configured in `astro.config.mjs`).

Loader (GSAP timeline) + scroll reveals run on the homepage only. Inner pages just fade in; nav is forced to its solid "scrolled" state.

## Tech stack (as built)

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Astro** `^6.4.6` | `output: 'static'` |
| Styling | **Tailwind CSS v4** `^4.3.1` | `@tailwindcss/vite` plugin — **no** `tailwind.config.*` file |
| Animation | **GSAP** `^3.15.0` | ScrollTrigger for reveals + nav scroll state |
| Smooth scroll | **Lenis** `^1.3.23` | package is `lenis` (`import Lenis from 'lenis'`), wired to GSAP ticker |
| Deploy | **Undecided** | static `dist/` — host-agnostic, any static host works |
| Node | `>=22.12.0` | |

Scripts: `npm run dev`, `npm run build`, `npm run preview`.

Key config facts:
- Tailwind v4 is set up via `vite: { plugins: [tailwindcss()] }` in `astro.config.mjs`. There is no JS config file — **all** design tokens live in `@theme {}` in [src/styles/global.css](src/styles/global.css).
- Content collections use the Astro 6 Content Layer API: schema in [src/content.config.ts](src/content.config.ts) (note: `src/content.config.ts`, not `src/content/config.ts`), `glob` loader, `render(entry)` from `astro:content`.
- **Never** add an unlayered `* { margin:0; padding:0 }` reset to `global.css`. Unlayered CSS beats Tailwind v4's `@layer` utilities and silently cancels every spacing utility. Tailwind preflight already resets these.

## Design system (as implemented)

Direction: dark, one orange accent. Source of truth for intent is [DESIGN.md](DESIGN.md); tokens are declared once in `@theme {}` — Tailwind v4 emits both utility classes (`bg-ground`, `text-muted`, `font-display`, `max-w-container`) and CSS vars (`var(--color-ground)`).

### Colors

| Token | Hex | Use |
|---|---|---|
| `ground` | `#121110` | page base |
| `ground-deep` | `#0C0B0A` | footer |
| `surface` | `#1B1A18` | raised panels, row hover |
| `rule` | `#2B2926` | hairlines, borders |
| `text` | `#EDEAE4` | primary text |
| `muted` | `#A39E95` | body secondary, metadata |
| `accent` | `#FF6A1F` | the one orange pop — links, emphasis, focus |
| `accent-soft` | `#2A1710` | tag/badge fill |
| `accent-border` | `#7A3412` | tag/badge border |

One accent only. No second accent color, no gradients, no glass.

### Fonts

- `font-display` / `font-sans` → Bricolage Grotesque (variable) — headlines and body.
- `font-mono` → JetBrains Mono — data only: dates, tags, stack, metric values.
- Loaded via Google Fonts in [src/layouts/Layout.astro](src/layouts/Layout.astro). No italics (emphasis words use `not-italic text-accent`).

### Type scale

**16px body minimum, 14px hard floor** — never go below 14px on any text (WCAG/readability rule). Hero headline 44px desktop / 34px mobile; section headlines 28/26px; inner-page H1 36/26px; prose H2/H3 20px; body 16px; nav, metadata, labels, tags 14px. Body line-height 1.8–2.

Container widths: `max-w-container` = 1100px, `max-w-content` = 720px (inner pages).

### Layout pattern

Every section: full-width `<section>` (bg edge-to-edge) + inner `max-w-container mx-auto px-7 lg:px-8`. Inner pages use `max-w-content`.

### Nav states

State-driven CSS (no JS color toggling). Default = transparent over the hero. `.scrolled` / `.menu-open` → translucent graphite bg. JS only toggles the `scrolled`/`menu-open` classes.

## Commit convention

**Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`, …).

Use the global `commit-strategy` skill for every commit message and the `write-pr` skill for every PR.

Redesign in progress: see [docs/spec.md](docs/spec.md) (GitHub issue #1). Branches: `main` = deployed, `dev` = integration. Every ticket branches from `dev` and its PR merges into `dev`. Never merge into `main` until Dzaky says so.

**Hard rule — no AI attribution.** Never add `Co-authored-by`, `Co-author`, or any Claude/AI/tool attribution to commit messages or git config. Commits must appear as solely Dzaky's work. Git identity: `dzakybewe <dzakybewe@gmail.com>`.

## Adding a new project

Drop a `.md` file in [src/content/projects/](src/content/projects/). Slug = filename. It auto-appears on the homepage Projects list and gets a `/projects/[slug]` page. Frontmatter schema ([src/content.config.ts](src/content.config.ts)):

```yaml
---
title: Project Name
subtitle: SaaS · Personal Project        # type/role line
period: 2025 – ongoing
order: 1                                  # controls list order (ascending)
tags:
  - Next.js
  - Supabase
summary: One-line description.
highlights:
  - Bullet shown on the case page
  - 'Quote any value with a colon: like pricing'   # YAML: colon-in-string needs quotes
links:                                    # optional — omit the whole key if none
  website: https://example.com
  appStore: https://apps.apple.com/...
  playStore: https://play.google.com/...
  github: https://github.com/...
  gitlab: https://gitlab.com/...
---

Markdown body — rendered into the case page (.prose-body styles).
```

Gotchas:
- `links` is an optional object. If a project has no links, omit the `links:` key entirely — do **not** leave it present with only comments (parses as `null`, fails schema).
- Any frontmatter string containing `:` must be quoted.

## Pending TODOs

- [ ] **Photo** — replace placeholder in [Hero.astro](src/components/Hero.astro). Add `public/photo.png`, swap the `.photo-placeholder` div for `<img src="/photo.png" alt="Dzaky Wardana" …>`.
- [ ] **Logo** — replace text logo in [Nav.astro](src/components/Nav.astro) with `public/logo.svg` when ready.
- [ ] **Domain** — set real domain in: `site:` in `astro.config.mjs`, canonical/OG tags in [Layout.astro](src/layouts/Layout.astro), and footer in [Footer.astro](src/components/Footer.astro).
- [ ] **OG image** — add `public/og-image.png`, wire `og:image` in [Layout.astro](src/layouts/Layout.astro).
- [ ] **Project links** — add real repo URLs: BiteWise (GitHub), Sakera Kendari (GitHub/GitLab). Kartika Jasa Karya and Umeds and Kalla Friends already have links.
- [ ] **Dark mode** (optional) — hook left in [global.css](src/styles/global.css) if wanted later.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues on `dzakybewe/bewe-portfolio` (via `gh`). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.
