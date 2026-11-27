# floodedbasementcleanup.us

Nationwide flooded basement cleanup website. Built with **Astro** (static output) and structured around **Koray Tuğberk's semantic SEO framework** for maximum topical authority.

**Live:** https://floodedbasementcleanup.us
**Hosting:** Cloudflare Pages
**Repo:** https://github.com/mutee-haider/flooded-basement-cleanup-nationwide

---

## Quick start

```bash
npm install
npm run dev        # starts dev server at localhost:4321
npm run build      # builds static site to ./dist
npm run preview    # preview the production build locally
```

## What this site generates

Astro turns the data files + templates into a full static site:

| Page type             | Source file                                  | Pages generated |
| --------------------- | -------------------------------------------- | --------------- |
| Home                  | `src/pages/index.astro`                      | 1               |
| Services hub          | `src/pages/services/index.astro`             | 1               |
| Service pages         | `src/pages/services/[service].astro`         | **15**          |
| States hub            | `src/pages/states/index.astro`               | 1               |
| State pages           | `src/pages/states/[state].astro`             | **50**          |
| State + Service pages | `src/pages/states/[state]/[service].astro`   | **750**         |
| About, Contact, Legal | individual files                             | 6               |
| Blog hub + posts      | `src/pages/blog/`                            | 1 + N           |
| **Total**             |                                              | **~825+ pages** |

All driven by two data files: `src/data/services.json` and `src/data/states.json`.

---

## Koray semantic SEO framework — applied

### 1. Central entity
**"Flooded basement cleanup"** — declared on the homepage, repeated as the parent entity on every service page.

### 2. Attributes (sub-topics)
Each of the 15 services is a formal *attribute* of the central entity. Service pages declare:
- `centralEntity` — the sub-entity (e.g. "flood water removal")
- `parentEntity` — always "flooded basement cleanup"
- `attributes[]` — sub-attributes of that service (e.g. submersible pump-out, truck-mounted extraction)

### 3. Context (location layer)
50 state pages × 15 services = **750 entity-attribute-context pages** — the long-tail money pages.

### 4. Source context (informational layer)
`/blog/` — process guides, mold timelines, insurance claim guides, water damage categories. Supports the commercial pages with "why/how" content.

### 5. Semantic internal linking
Every page:
- Links up to its parent entity
- Links sideways to sibling attributes
- Links down to contextual sub-pages
- Breadcrumb trail on every page (with Schema.org markup)

### 6. Structured data
`BaseLayout.astro` emits `Organization` + `WebSite` schema on every page. Service and location pages add `Service` schema with `areaServed`. Breadcrumbs emit `BreadcrumbList`.

---

## File structure

```
.
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
└── src/
    ├── data/
    │   ├── site.json       # brand, nav, contact
    │   ├── services.json   # 15 services (Koray attributes)
    │   └── states.json     # 50 states with region, climate, cities
    ├── styles/
    │   ├── variables.css   # design tokens
    │   └── global.css      # all global styles
    ├── components/
    │   ├── SEO.astro
    │   ├── Header.astro · Footer.astro
    │   ├── Hero.astro · CTABand.astro
    │   ├── ServiceCard.astro · StateGrid.astro
    │   └── ContactForm.astro
    ├── layouts/
    │   ├── BaseLayout.astro    # every page wraps in this
    │   ├── ServiceLayout.astro # Koray structure for services
    │   ├── StateLayout.astro   # Koray structure for states
    │   └── BlogLayout.astro
    ├── content/
    │   └── blog/               # add .md posts here
    └── pages/
        ├── index.astro
        ├── about.astro · contact.astro · 404.astro
        ├── privacy.astro · terms.astro · disclaimer.astro
        ├── services/
        │   ├── index.astro
        │   └── [service].astro        → 15 pages
        ├── states/
        │   ├── index.astro
        │   ├── [state].astro          → 50 pages
        │   └── [state]/
        │       └── [service].astro    → 750 pages
        └── blog/
            ├── index.astro
            └── [...slug].astro
```

---

## How to expand

### Add a service
Edit `src/data/services.json` — add an object with slug, title, attributes, processSteps, etc. Astro auto-generates the service page + 50 state×service pages for it.

### Add a state
Edit `src/data/states.json`. All 15 service pages auto-generate for it.

### Add a blog post
Create `src/content/blog/my-post.md` with frontmatter:
```markdown
---
title: "What to do when your basement floods"
description: "Step-by-step emergency response guide."
pubDate: "2026-11-27"
layout: ../../layouts/BlogLayout.astro
---
Your markdown content here.
```

### Customize per-service content
Each `[service].astro` has a content slot. Add service-specific long-form content there if you want it to differ from the auto-generated template.

---

## Deploy to Cloudflare Pages

1. Push to GitHub.
2. In Cloudflare → Pages → Create project → Connect GitHub repo.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20
4. Attach the domain `floodedbasementcleanup.us`.

---

## License

Proprietary — all rights reserved.
