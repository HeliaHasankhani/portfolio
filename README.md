# Helia Hasankhani — Portfolio

Next.js 14 + TypeScript portfolio/resume site, built to replace the previous
`heliahk-portfolio.vercel.app`. Bilingual (English/Farsi, with RTL), a
Three.js hero scene, and GSAP scroll/hover animations.

## Design direction

The whole visual language is borrowed from the world you actually work in —
CAD/3D-editor viewports and digital-twin tooling — rather than a generic
"dev portfolio" template:

- **Signature element**: the bracketed "viewport frame" (`ViewportFrame.tsx`)
  used around the hero scene, skill modules, project cards, and the contact
  panel — like panel chrome in a 3D editor.
- **Hero**: a Three.js wireframe scene (icosahedron shell + nested box +
  scattered "survey points"), auto-rotating with cursor parallax and a live
  rotation readout — deliberately restrained, not a particle storm.
- **Type system**: Space Grotesk (headings), Inter (body), IBM Plex Mono
  (labels/eyebrows/data — the "spec sheet" feel), Vazirmatn for Farsi.
- **Palette**: near-black blueprint background, wireframe blue (`#5b8cff`),
  CAD-amber accent (`#f2b84b`) used sparingly for tech tags/highlights.
- No project screenshots are used anywhere by design — everything is
  text/data-driven, consistent with the "spec sheet" aesthetic. You can add
  real screenshots later if you want (see "Adding project images" below).

## Getting started

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Fonts (Space Grotesk, Inter, IBM Plex Mono,
Vazirmatn) are fetched from Google Fonts at build time via `next/font`, so
you'll need an internet connection the first time you run `dev`/`build`.

## Project structure

```
app/
  layout.tsx        Root layout, font loading, metadata
  page.tsx           Assembles all sections
  globals.scss        Design tokens (colors, type, spacing) + resets
components/
  Nav.tsx              Sticky nav + language toggle
  Hero.tsx / HeroScene.tsx   Hero copy + Three.js scene
  Profile.tsx           "Spec sheet" about section
  Skills.tsx             Skill groups
  Projects.tsx            Project cards (GSAP tilt-on-hover)
  Experience.tsx           Work-history timeline
  Contact.tsx              Contact links + resume downloads
  Footer.tsx
  ViewportFrame.tsx      Shared corner-bracket frame (the signature motif)
  Reveal.tsx               Shared GSAP ScrollTrigger reveal wrapper
lib/
  content.ts        All EN/FA text lives here — edit this to change copy
  LocaleProvider.tsx   EN/FA context (toggle, dir="rtl"/"ltr")
public/
  resume-en.pdf / resume-fa.pdf   Powers the "Download resume" buttons
```

## Editing content

Everything visible on the page — nav labels, hero tagline, profile text,
skills, project descriptions, experience bullets, contact copy — lives in
**`lib/content.ts`**, split into `en` and `fa`. You don't need to touch any
component file to update copy; just edit the strings there.

To add a new project, add an object to `projects.items` in **both** the
`en` and `fa` blocks (same array position keeps them in sync):

```ts
{
  tag: "Freelance",
  title: "Project Name",
  period: "2024 – 2025",
  description: "One or two sentences about what it does.",
  stack: ["Next.js", "Three.js"],
  link: { label: "Live site", href: "https://example.com" }, // optional
}
```

## Updating the resume files

The "Download resume" buttons point to `public/resume-en.pdf` and
`public/resume-fa.pdf`. Replace those files (keep the same filenames) any
time you update your resume — no code changes needed.

## Adding project images (optional)

The current design is intentionally text/data-only. If you'd like to add
screenshots later: drop images into `public/projects/`, then in
`components/Projects.tsx` render an `<img>` inside `.cardHead` (or above
it) sourced from `item.image` — you'd add an `image` field per project in
`content.ts` the same way `link` works now.

## Deploying to Vercel

> **If the build fails on the Vazirmatn font import**: Google Fonts'
> subset name for it may differ from what's set here (`subsets: ["arabic"]`
> in `app/layout.tsx`). Check the font's page on fonts.google.com or just
> remove the `subsets` line — Next will fall back to loading all subsets.

**Option A — Vercel dashboard (easiest):**
1. Push this project to a GitHub repo.
2. Go to https://vercel.com/new, import the repo.
3. Framework preset auto-detects "Next.js" — leave defaults, click Deploy.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # subsequent production deploys
```

Either way, once connected, every push to your main branch redeploys
automatically.

## Notes on the build

- Built with **Next.js 14** (App Router) + **React 18** for stability. Your
  Spatium stack uses Next 16 / React 19 — this project isn't pinned to
  those on purpose, since some of their APIs were still stabilizing at the
  time of writing. Upgrading later is straightforward if you want to match:
  bump `next`, `react`, `react-dom` in `package.json` and run
  `npm install`.
- This was written and reviewed without running `npm install` in the
  environment that generated it (no package registry access there), so
  please run `npm run build` once locally before deploying, in case a
  dependency version needs a small bump.
