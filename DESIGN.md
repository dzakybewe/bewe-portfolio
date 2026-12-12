# Design

Status: **approved direction** (2026-12-12). Refreshed from the built site after ticket #8 lands. Preview: `.impeccable/preview/one-accent-preview.html`.

## Direction

Pinned by Dzaky in the grill (2026-12-12): dark mood, one bright accent, modern sans headlines + mono for small data labels, code-generated particle-morph hero (phone → browser → initials on scroll). Mode: Experience (portfolio) with a recruiter-first reading path.

- **Thesis:** one spectacle, then pure proof. The hero performs "mobile, then web, then me" without copy; every section after it is quiet and fact-led. Refuses the category default of a photo hero plus skill-badge grid.
- **Scene:** recruiters on a laptop in an office or at home in the evening; dark ground keeps the particle field legible and is Dzaky's explicit choice.

## Colors

Dzaky tried a multi-color "diner" palette (2026-12-12) and rejected it: **one accent that pops, nothing else.** Locked: diner orange `#FF6A1F` on graphite `#121110`.

Strategy: Restrained. Neutrals + one orange accent used sparingly (role label, metric arrows, ~1 in 6 particles, focus rings, selection, Contact link underline). No second accent, no glows, no gradients, no glass.

| Token | Value | Use |
|---|---|---|
| `ground` | `#121110` graphite | page background |
| `surface` | `#1B1A18` | raised panels |
| `rule` | `#2B2926` | hairlines, borders, placeholder outlines |
| `text` | `#EDEAE4` | primary text, most particles |
| `muted` | `#A39E95` | secondary text, metadata (≥ 4.5:1 on ground) |
| `accent` | `#FF6A1F` diner orange | the one pop |

## Typography

- **Bricolage Grotesque** (variable, opsz 12–96): display and body. Headlines weight 600, tracking -0.025 to -0.035em, line-height ~1. Body 17px / 1.7, weight ~350.
- **JetBrains Mono**: only for data: dates, periods, stack, metric values (tabular numerals). Never for headings or prose. 14px minimum.
- Scale: hero name clamp(52px → 112px); section heading clamp(36px → 64px); case title 40px; body 17px; meta 14px. Floor 14px everywhere.
- No eyebrow/kicker labels above headings, no section numbers.

## Layout

- Container 1180px, side padding 28px. One spacing rhythm; generous space above headings (≈140px between sections).
- Hero: 300vh sticky stage, canvas full-bleed, name + role + one line + CTA anchored bottom-left, particle object on the right (centered top on phones).
- Work: featured project = text column + metrics panel (2-col grid of hairline cells) + screenshot placeholder row (dashed, labeled "screenshot"). More work = hairline list: name · context · stack.
- Contact: oversized "Let's talk" line with accent-underlined links, plus Download CV.
- Radii: 14px panels, 18px screenshot frames, pill CTA. Elevation by border only, no shadows.

## Components

- **Nav:** transparent over hero, solid ground + bottom rule after the hero (class-toggled, CSS-driven).
- **Primary CTA:** pill, text-colored fill, ground text; hover fills with accent (ease-out .25s).
- **Links:** underline offset 4px; focus ring 2px accent, offset 3px.
- **Metric cell:** mono value (accent arrow for before → after) + muted label.

## Motion

One authored moment: the particle morph. Intro assembly ~1.6s ease-out from scattered to phone; scroll drives phone → browser → initials with cubic in-out; slight idle drift. No per-section fade-ins beyond what Lenis smoothing provides. Reduced motion: static phone frame, no drift, no morph. Phones: ~900 particles vs ~2200 desktop. No WebGL: static hero (text only + static outline graphic).
