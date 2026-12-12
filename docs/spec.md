# Spec: Portfolio redesign (dark, particle-morph hero)

> **Status: shipped to `main`** (tickets #2 to #10 merged, audit fixes and cursor/scroll/page-wipe follow-ups after). This file is the original spec kept for history; for how the site works today see CLAUDE.md and DESIGN.md.

## Problem Statement

Dzaky's portfolio presents him as a "Mobile Developer · Flutter Specialist" in a cream, print-editorial layout. He doesn't want to be seen only as a mobile developer, he dislikes the current colors, and the site reads like a nicely formatted CV, so it blends in with every other portfolio a recruiter skims that day. It also carries a Writing section he never filled, with placeholder articles that weaken the "real, shipped work" message.

## Solution

A redesigned single-page portfolio that labels Dzaky as a **Software Engineer**, aimed at recruiters first, with one memorable moment: a code-generated 3D **particle morph** hero in which thousands of points form a phone, flow into a browser window, then into his name as the visitor scrolls. That's "started on mobile, not limited to it" without a word of copy. Everything else is fast, dark and proof-first: three featured case studies that lead with real metrics, a compact list of other work, experience, a personal About with his photo, and a Contact section with a CV download. Writing is removed.

## User Stories

1. As a recruiter, I want to see Dzaky's name and the label "Software Engineer" within the first screen, so that I know who he is and what he does in seconds.
2. As a recruiter, I want the first screen to show something unusual, so that I remember this portfolio after reviewing many others.
3. As a recruiter, I want the hero animation to tell me he works across mobile and web, so that I don't pigeonhole him as mobile-only.
4. As a recruiter, I want the page to show content immediately with no loading screen, so that I don't bounce while waiting.
5. As a recruiter, I want a clear path from the hero to his work, so that I can jump to proof without hunting.
6. As a recruiter, I want the Work section to come right after the hero, so that I see shipped projects before biography.
7. As a recruiter, I want three featured projects given the most space, so that I focus on his strongest work.
8. As a recruiter, I want each featured project to lead with its key numbers (e.g. crash-free 32% → 85%, 500+ weekly users), so that I can judge impact at a glance.
9. As a recruiter, I want each featured project to have its own page with problem, what he did, and result, so that I can read deeper if interested.
10. As a recruiter, I want links to the live product (website, App Store, Play Store) where they exist, so that I can verify the work is real.
11. As a recruiter, I want a compact "more work" list for smaller projects, so that I see breadth without wading through it.
12. As a recruiter, I want an Experience section with roles, companies, dates and short outcomes, so that I can map his career quickly.
13. As a recruiter, I want an About section with his photo and a short personal bio, so that the site feels like a person and not a template.
14. As a recruiter, I want an at-a-glance block (location, education, primary stack, languages, availability), so that I can check fit criteria fast.
15. As a recruiter, I want a Contact section with email, LinkedIn and GitHub, so that I can reach out through my preferred channel.
16. As a recruiter, I want a "Download CV" button, so that I can forward a PDF internally.
17. As a recruiter on a phone, I want the hero to still feel alive but load fast, so that the site works on mobile data.
18. As a visitor with "reduce motion" enabled, I want a still hero frame instead of animation, so that the site respects my settings.
19. As a visitor whose device can't run WebGL, I want a static fallback hero, so that I still see his name and label.
20. As a visitor using a keyboard or screen reader, I want the hero canvas to be decorative and the real heading to be text, so that nothing important is locked inside the 3D.
21. As a visitor, I want strong text contrast on the dark background, so that everything is readable.
22. As a visitor, I want navigation that stays usable while scrolling, so that I can jump between sections.
23. As a visitor on a case-study page, I want an easy way back to the homepage work list, so that I can compare projects.
24. As a visitor following an old /writing link, I want a sensible result (not a broken page), so that the site doesn't look abandoned.
25. As Dzaky, I want screenshot placeholders in each case study, so that I can drop real screenshots in later without redesigning the page.
26. As Dzaky, I want a CV placeholder link if no PDF exists yet, so that I can add the file later without code changes beyond the file itself.
27. As Dzaky, I want projects to stay as content files, so that adding or editing a project doesn't require touching layout code.
28. As Dzaky, I want a "featured" flag on projects, so that I choose which projects get the big treatment.
29. As Dzaky, I want design tokens defined in one place, so that I can change the accent color later in one edit.
30. As Dzaky, I want the hero animation to stay smooth and light, so that it doesn't hurt page performance scores.
31. As Dzaky, I want the site to remain a static build, so that I can deploy to any static host.

## Implementation Decisions

- **Stack:** stay on Astro (static output) + Tailwind v4 tokens + GSAP/Lenis. Add Three.js for the hero only, loaded as a single client-side island. No framework migration.
- **Positioning copy:** label is "Software Engineer". Flutter/mobile becomes supporting evidence, not the headline.
- **Visual direction:** dark mood. Near-black graphite base, off-white text, one bright accent. Accent chosen from 2–3 swatches (e.g. electric blue vs. signal orange) shown on the real hero during the design step. All current cream/teal tokens are replaced.
- **Typography:** strong modern sans for headlines (tight, large) + monospace for small labels (dates, tags, metadata). Serif display face removed. Exact fonts chosen in the design step. Readability floor from CLAUDE.md stays (16px body, 14px minimum).
- **Page structure (homepage):** Hero → Work (3 featured + "more work" list) → Experience → About (with photo) → Contact → Footer.
- **Hero module (particle morph):** one self-contained module that owns the canvas, a fixed set of particle target shapes generated in code (phone silhouette, browser window, name/initials), and morph progress driven by scroll position. Interface: mount into a container; reports nothing back; respects a quality tier. No external 3D assets.
  - Intro: particles assemble into the phone on load; this replaces the GSAP loader.
  - Quality tiers: full (desktop), lite (phones/low-power: far fewer particles), still (prefers-reduced-motion: render one static frame, no scroll morph), fallback (no WebGL: static text/graphic hero).
  - The canvas is decorative (`aria-hidden`); name and label exist as real HTML text.
- **Loader:** removed entirely.
- **Projects content:** keep the content collection. Add a `featured` boolean and optional `metrics` (label + value pairs) and `screenshots` (placeholder-friendly) to the project schema. Featured: Umeds, Kalla Friends, Kartika Jasa Karya. More work list: BiteWise, Sakera Kendari, Dotify.
- **Case-study pages:** numbers-first layout: metrics band, then problem / what I did / result from the markdown body, then screenshot placeholders, then links. Only featured projects need a full page; non-featured may keep a lighter page or link out (decided in tickets).
- **Writing:** remove the section, the article pages and the collection. Old `/writing/*` URLs should not 404 into nothing: redirect to the homepage.
- **About:** move photo from hero to About. Keep the at-a-glance facts and education.
- **Contact:** email, LinkedIn, GitHub, Download CV (placeholder PDF path until Dzaky supplies one). GitLab may stay as a secondary link.
- **Nav:** sections update to Work / Experience / About / Contact. State-driven styling stays (JS toggles classes only), recolored for the dark theme.
- **Design tokens:** all colors/fonts declared once in the Tailwind `@theme` block, per CLAUDE.md conventions.

## Testing Decisions

- **No automated test suite.** This is a static portfolio; Dzaky chose not to add test tooling or dependencies.
- **Verification per UI change:** build the site, take screenshots on desktop and phone, and run impeccable + awwwards audits, per the workflow. Report findings and scores; fix only after approval.
- **Manual checks to include where relevant:** hero shows "Software Engineer" as real text; 3 featured projects come first; case pages show metrics and links; /writing/* redirects home; reduced-motion shows a still hero; no-WebGL shows the fallback hero; Contact has a Download CV link.
- **Real phone test** of the lite 3D tier before launch.

## Out of Scope

- Real app screenshots (placeholders only; Dzaky supplies later).
- The CV PDF itself (placeholder link only).
- Blog/writing in any form.
- Dark/light theme toggle.
- Domain, OG image, logo and hosting choice (existing TODOs, separate work).
- Full 3D world / game-like navigation.
- Framework migration.
- Automated test suite (Playwright or otherwise).

## Further Notes

- Decisions came from a grill session on 2026-12-12 with Dzaky.
- Build order follows Dzaky's workflow: tickets in waves → impeccable design (PRODUCT.md + DESIGN.md + preview, approved) → one PR per ticket on feature branches off `dev` (to be created from `main`).
- Real content only. No invented metrics or testimonials.
