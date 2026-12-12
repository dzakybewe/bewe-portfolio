# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: company recruiters and hiring managers skimming many portfolios, mostly on a laptop during work hours, sometimes on a phone. Their job is to decide in under a minute whether Dzaky is worth an interview, and to forward something (a link or a CV PDF) internally.

Secondary (unconfirmed weight): potential freelance clients checking shipped work.

## Product Purpose

Personal portfolio for Dzaky Wardana, software engineer based in Jakarta. It exists to prove real, shipped production work across mobile and web, and to be the one portfolio a recruiter remembers after reviewing many. Success means a recruiter leaves knowing his name, that he is a software engineer (not mobile-only), and at least one concrete result he shipped.

## Positioning

Label: **Software Engineer** (confirmed; chosen over "mobile developer" and "product engineer"). Started on mobile (Flutter), not limited to it: also ships web (Next.js). The proof that a neighboring portfolio can't copy is his own shipped results, e.g. Umeds crash-free rate 32% → 85% on Android and 57% → 89% on iOS for 500+ weekly active users, and finding that 20% of Umeds users were on iPads running in iPhone compatibility mode.

## Operating Context

Recruiters open the link from LinkedIn, email or an ATS, skim the first screen, jump to work, check dates and companies, and grab a CV to forward. Some visitors use reduced motion or low-power phones.

## Capabilities and Constraints

- Static site, Astro + Tailwind v4 + GSAP/Lenis; Three.js only for the hero. Host undecided (any static host).
- Homepage order: Hero → Work → Experience → About → Contact. Featured projects get case-study pages.
- Writing/blog removed; Dzaky does not write articles.
- No automated test suite; verification is screenshots + design audits.
- No external 3D assets; hero 3D is generated in code.
- Spec: docs/spec.md (GitHub issue #1).

## Brand Commitments

- Name: Dzaky Wardana. Label: Software Engineer.
- Voice: plain, first person, honest about what he learned; no hype. Existing project copy is his own words; ask before replacing factual copy.
- Personal photo exists and stays (moves to About).

## Evidence on Hand

- Projects (src/content/projects/): Umeds, Kalla Friends, Kartika Jasa Karya (featured); BiteWise, Sakera Kendari, Dotify (more work). Real metrics and store/site links are in their frontmatter.
- Experience entries and education (Brawijaya University, CS, GPA 3.76; Bangkit Academy 2024) in the current About/Experience components.
- Photo: public/photo.jpg.
- Absent: app screenshots (placeholders until Dzaky supplies them), CV PDF (placeholder path), logo, OG image, domain. Do not fabricate metrics, testimonials or client logos.

## Product Principles

1. Proof before biography: shipped results come first and are verifiable through live links.
2. One memorable moment, not a theme park: the hero is the spectacle, everything else is fast and calm.
3. Wider than mobile: every surface should read "software engineer", with mobile as evidence.
4. Real content only: placeholders are labeled as placeholders, never dressed up as work.
5. Respect the visitor's device: fast on phones, honors reduced motion, works without WebGL.

## Accessibility & Inclusion

Body text 16px minimum, 14px hard floor. WCAG AA contrast on the dark ground. Hero canvas is decorative; all meaning lives in real text. Reduced-motion and no-WebGL fallbacks required.
