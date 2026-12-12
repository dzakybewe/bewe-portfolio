# Design

Status: **approved and shipped** (2026-12-12). Refreshed from the built site. Preview: `.impeccable/preview/one-accent-preview.html`.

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

- Container 1100px, side padding 28px. One spacing rhythm; generous space above headings (≈140px between sections).
- Hero: 300vh (240vh on phones) sticky stage, canvas full-bleed, name + role + one line + CTA anchored bottom-left, particle object on the right (centered top on phones).
- Work: featured project = text column + metrics panel (2-col grid of hairline cells) + screenshot placeholder row (dashed, labeled "screenshot"). More work = hairline list: name · context · stack.
- Contact: oversized "Let's talk" line with accent-underlined links, plus Download CV.
- Radii: 14px panels, 18px screenshot frames, pill CTA. Elevation by border only, no shadows.

## Components

- **Nav:** transparent over hero, solid ground + bottom rule after the hero (class-toggled, CSS-driven). Links 44px tall; accent underline draws in from the left on hover/active.
- **Cursor (mouse only):** accent dot + trailing ring; over clickable items the dot becomes a small ↗ arrow and the ring fades, so nothing covers the text. Touch stays native.
- **Scroll:** native scrollbar hidden; 3px accent progress line on the right edge.
- **Skip link + focus:** skip-to-content link; one 2px accent focus ring everywhere.
- **Primary CTA:** pill, text-colored fill, ground text; hover fills with accent (ease-out .25s).
- **Links:** underline offset 4px; focus ring 2px accent, offset 3px.
- **Metric cell:** mono value (accent arrow for before → after) + muted label.

## Motion

One authored moment: the particle morph. Intro assembly ~1.8s ease-out from scattered to phone; scroll drives phone → browser → initials "DW", reversible, with slight idle drift and pointer parallax (full tier). Tiers: full ~11k particles, lite (phones/weak devices) ~4.2k, reduced motion = one still frame with no drift or morph, no WebGL = static SVG phone fallback. Supporting motion, all short and ease-out: link arrows and "More work" names nudge on hover, nav underline draws in, and a graphite page wipe between the homepage and case studies (skipped for reduced motion). No per-section entrance fades beyond what Lenis smoothing provides.
