# SEO Creation & Optimization Plan — GymGyte

Goal: make every page discoverable, correctly indexed by Google, and shareable on social with real previews. This is presentation/metadata work only — no changes to the diet/workout logic.

## Current state (audit)

- `/` (landing) has **no `head()`** — inherits the root title/description only. Bad for shareability.
- `/diet`, `/indian-diet`, `/workout` use `pageHead()` with title + description + og:\* but **no canonical, no og:url, no og:image, no JSON-LD**.
- Root `__root.tsx` sets a hardcoded page-specific title/description (should be generic sitewide defaults + Organization JSON-LD).
- No `robots.txt`, no `sitemap.xml`, no favicon variants (only `.ico`).
- No project domain set yet → use **relative** URLs in canonical/og:url (crawlers resolve at request time).

## Phase 1 — Per-route metadata (foundation)

1. Extend `src/lib/seo.ts` so `pageHead({ title, description, path, ogType?, image? })` also emits:
   - `og:url` (relative `path`)
   - `twitter:title`, `twitter:description`
   - `links: [{ rel: "canonical", href: path }]` (leaf-only)
   - optional `og:image` + `twitter:image`
2. Add a dedicated `head()` to `src/routes/index.tsx` for the landing page.
3. Update each planner route's `pageHead()` call to include `path` (`/diet`, `/indian-diet`, `/workout`).
4. Trim `src/routes/__root.tsx` to sitewide-only defaults: `charSet`, `viewport`, `og:type: "website"`, `og:site_name: "GymGyte"`, `theme-color`, generic fallback title/description. Remove page-specific copy.

Target metadata per page:

```text
/               "Free Diet & Workout Plan Maker — GymGyte"
/diet           "Free AI Diet Plan Generator (7-Day PDF) — GymGyte"
/indian-diet    "Indian Budget Diet Plan Generator (₹ per day) — GymGyte"
/workout        "Free Workout Plan Generator (3–6 day split) — GymGyte"
```

Descriptions <160 chars, keyword-front-loaded, action-oriented ("Generate…", "Download PDF, no signup").

## Phase 2 — Structured data (JSON-LD)

Add via `head().scripts`:

- **Root**: `Organization` + `WebSite` (with `SearchAction` pointing to `/`).
- **/**: `WebApplication` (applicationCategory: "HealthApplication", offers: free).
- **/diet, /indian-diet, /workout**: `WebApplication` + `HowTo` (Step 1: enter details → Step 2: generate → Step 3: download PDF) + `FAQPage` (3–5 Qs each: "Is it free?", "Do I need to sign up?", "How accurate are the calories?", etc.).

FAQ content also renders visibly on the page (Google requires the answer to be present in the DOM to grant the rich result).

## Phase 3 — Crawler files

- `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  ```
  (No `Sitemap:` line until a domain is set.)
- `src/routes/sitemap[.]xml.ts` — server route listing `/`, `/diet`, `/indian-diet`, `/workout`. `BASE_URL = ""` with TODO until custom domain is set.
- `src/routes/$.tsx` (splat 404): add `head()` with `robots: noindex, follow`.

## Phase 4 — On-page content SEO

- **Landing (`/`)**: ensure a single visible `<h1>` matches primary keyword ("Free Diet & Workout Plan Maker"). Verify subsections use `<h2>`.
- **Planners**: `<h1>` already correct via `PageHeader`. Add a short intro paragraph above the form (~40 words) containing the keyword — SSR needs indexable text, not just a form.
- Add an FAQ section (accordion or plain `<details>`) at the bottom of each planner page mirroring the JSON-LD FAQ.
- Internal linking: landing page's feature cards already link to planners — verify anchor text uses the keyword ("Free diet plan", not "Try it").
- All `<img>` need descriptive `alt`; decorative icons already use `aria-hidden`.

## Phase 5 — Technical polish

- **Favicons**: add `favicon.svg` (crisp on hi-DPI) + `apple-touch-icon.png` (180×180) + `manifest.webmanifest` (name, short_name, theme_color `#84cc16`, icons). Link them from `__root.tsx` `head().links`.
- **Preload the LCP asset** on `/` (hero image or first Archivo Black font weight) via a per-route `<link rel="preload">`.
- **Fonts**: already have `preconnect` + `display=swap`. Consider dropping unused Inter weights (400,500,600,700,800,900 → 400,600,800) to shave ~30 KB from the font request.
- Verify `og:image` is only set on leaf routes (never root/layout).
- Confirm no `Route.useRouter()` pattern and no hash-based nav (already good).

## Phase 6 — After first publish (unblocks the rest)

Once the project has a Published or Custom Domain URL:

1. Flip `BASE_URL` in sitemap to the real origin.
2. Add `Sitemap: https://<domain>/sitemap.xml` to `robots.txt`.
3. Optionally generate a real `og:image` (1200×630) per route via the imagegen tool and set absolute URLs.
4. Submit sitemap to **Google Search Console** and **Bing Webmaster Tools**.
5. Re-run the SEO scanner (`Rescan` in SEO & AI search tab) to confirm all findings pass.

## Technical file map

| File                                  | Change                                                         |
| ------------------------------------- | -------------------------------------------------------------- |
| `src/lib/seo.ts`                      | extend helper with `path`, canonical link, twitter tags, image |
| `src/routes/__root.tsx`               | strip page copy; add sitewide defaults + Organization JSON-LD  |
| `src/routes/index.tsx`                | add `head()` + `WebApplication` JSON-LD + FAQ section          |
| `src/routes/diet.tsx`                 | pass `path`, add HowTo/FAQ JSON-LD, add intro + FAQ blocks     |
| `src/routes/indian-diet.tsx`          | same as diet                                                   |
| `src/routes/workout.tsx`              | same as diet                                                   |
| `src/routes/$.tsx`                    | `noindex, follow` meta                                         |
| `src/routes/sitemap[.]xml.ts`         | new server route                                               |
| `public/robots.txt`                   | new                                                            |
| `public/manifest.webmanifest` + icons | new                                                            |

## What I will NOT change

- Diet/workout math (`src/lib/planners.ts`, `src/lib/indianDiet.ts`).
- Visual design / component styles.
- PDF module.
- Business logic in any route.

## Out of scope (needs user input)

- Real project domain (blocks absolute URLs + sitemap `Sitemap:` line).
- Custom `og:image` artwork per page (optional, needs approval before I imagegen).
- Semrush-backed in-app SEO dashboard (would need the Semrush connector — mention only if you want persistent tracking built into the app).

Approve this plan and I'll implement Phases 1–5 in one pass; Phase 6 waits for the domain.
