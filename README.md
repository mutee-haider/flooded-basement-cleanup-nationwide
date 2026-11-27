# floodedbasementcleanup.us — MH Restoration

Nationwide flooded basement cleanup website. Astro (static output), built around a **Koray-inspired semantic SEO framework**, branded as **MH Restoration**, with the 24/7 call line **(800) 231-6861** as the primary call-to-action throughout.

**Live domain:** https://floodedbasementcleanup.us · **Hosting:** Cloudflare Pages · **Repo:** https://github.com/mutee-haider/flooded-basement-cleanup-nationwide

---

## Quick start

```bash
npm install
npm run dev      # localhost:4321
npm run build    # static output to ./dist
npm run preview
```

Node 20 (see `.nvmrc`).

## Deploy to Cloudflare Pages
- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Node version: **20** (set `NODE_VERSION=20` env var, or rely on `.nvmrc`)
- Attach domain `floodedbasementcleanup.us`

---

## Content & brand rules enforced sitewide
These are baked into the content and components:
- **Call CTA first** — (800) 231-6861 in the header, hero, every CTA band, footer, and a sticky mobile call bar.
- **No prices or price promises, no discounts/deals, no guarantees/warranties.** The only dollar figures anywhere are a clearly-attributed third-party national benchmark (Angi) in the cost guide.
- **No first-person provider voice** (no "we/our/us/I") and nothing that claims the site performs the work. The model is stated honestly as an information + restoration-provider referral service.
- **No fabricated trust** — no invented reviews, testimonials, ratings, certifications, crews, offices or background-check claims.
- Safety/technical claims are grounded in EPA, CDC, FEMA/NFIP and IICRC S500.

## Architecture (launch scope)
```
/                                  Home (central commercial document)
/services/                         Services hub (grouped by recovery stage)
/services/<slug>/                  15 service pages — unique content each
/blog/                             Resources hub
/blog/<slug>/                      10 guides — unique content each
/locations/                        Service-areas hub (state sub-pages deferred)
/about/  /contact/
/how-it-works/  /how-providers-are-selected/  /editorial-policy/
/privacy/  /terms/  /disclaimer/   404
```
State/city/service-by-location pages are intentionally **not** generated yet (planned later, built individually with real local data — not templated).

## How content is structured (not a template)
Unique long-form content lives in data, rendered through shared layout chrome:
- `src/data/services.json` — service metadata, process steps, internal-link map.
- `src/data/service-content.json` — **unique** intro, sections, lists and FAQs per service.
- `src/data/blog-content.json` — **unique** full content + FAQs per guide.
- `src/data/site.json` — brand, phone, nav.
- `src/data/states.json` — states for the locations hub.
- `src/lib/linkify.js` — turns `[[slug|anchor]]` / `[[blog:slug|anchor]]` tokens into contextual internal links (Koray contextual bridges).

### Koray framework mapping
- **Central entity:** flooded basement cleanup (homepage) → repeated as `parentEntity` on service pages.
- **Attributes:** 15 services, each a distinct sub-entity with its own attributes/process.
- **Core section:** homepage + service hub + 15 services. **Outer section:** 10 guides.
- **Contextual bridges:** inline `[[..]]` links connect each page to the services/guides it references.
- **Semantic hierarchy:** services hub grouped by recovery stage; blog↔service cross-links follow the research link map.
- **EEAT / sources:** editorial-policy page + source grounding; honest business model on about/how-it-works.
- **Schema:** Organization + WebSite (sitewide), Service + FAQPage (services), Article + FAQPage (blogs), BreadcrumbList (inner pages), ItemList (hubs). No fake LocalBusiness.

## Images
No photo library or logo was present in the repo/workspace when this was built, so:
- An **MH Restoration SVG logo** was created at `public/images/logo.svg` (dark) and `public/images/logo-light.svg` (footer), plus `public/favicon.svg`. These render immediately.
- The design uses clean iconography rather than depending on photos, so nothing breaks if images are missing.
- To add real photos: drop optimized WebP files into `public/images/` and they can be wired into service/blog heroes (with descriptive alt text). Do not present stock images as completed projects.

## To do next
- Add real WebP photography and (optionally) swap the SVG logo for the brand logo.
- Build individual state (and later city) pages with genuine local data when ready.
- Connect Google Search Console, submit the sitemap, and monitor.
