# Lauren White — Portfolio

Personal portfolio site positioning Lauren White for AI product, growth, product marketing, and product operations roles. The flagship case study is **ArtPraxis**, an AI art instructor in active development.

**Official ArtPraxis domain:** [https://artpraxis.art](https://artpraxis.art)

Live portfolio URL: set `NEXT_PUBLIC_SITE_URL` after deploying (defaults to a placeholder in `src/lib/constants.ts`).

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Lucide icons
- Framer Motion (subtle, reduced-motion aware)
- Static-friendly architecture for Vercel

No Firebase, CMS, auth, or database dependencies in this portfolio app.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |

## Routes

- `/` — Home
- `/work/artpraxis` — ArtPraxis case study
- `/experience` — Narrative experience
- `/about` — About
- `/contact` — Contact
- Custom `not-found` (404)

## Deploy on Vercel

1. Push this repository to GitHub (already configured as `laurenelwhite/Portfolio`).
2. In [Vercel](https://vercel.com), **Add New Project** → import `Portfolio`.
3. Framework preset: **Next.js** (auto-detected).
4. Set environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://your-site.vercel.app` or a custom domain)
5. Deploy.
6. Optional: attach a custom domain in Vercel project settings.

## Content editing

| What | Where |
| --- | --- |
| Name, email, GitHub, LinkedIn, resume path | `src/lib/constants.ts` |
| Impact bullets | `src/content/impact.ts` |
| Experience roles | `src/content/experience.ts` |
| ArtPraxis case study copy | `src/content/artpraxis.ts` + `src/app/work/artpraxis/page.tsx` |
| Page copy | `src/app/**/page.tsx` |

### Resume

Place your PDF at:

```text
public/resume.pdf
```

The header **Resume** button links to `/resume.pdf`.

### LinkedIn

Set `linkedin` in `src/lib/constants.ts` to your confirmed profile URL (currently `null` → placeholder copy on Contact/Footer).

### Site URL

Update `SITE.url` in `src/lib/constants.ts` and/or set `NEXT_PUBLIC_SITE_URL` for canonical URLs, sitemap, and Open Graph.

## Portfolio images

CSS placeholders stand in for ArtPraxis screenshots. When you have real assets, add them here:

```text
public/images/artpraxis/
  hero.png
  master-review.png
  stage-progression.png
  lesson-atelier.png
```

Then replace the placeholder components in:

- `src/components/ArtPraxisVisual.tsx`
- `src/components/ProjectCard.tsx`

Do not scrape images from other sites. Prefer original product screenshots.

## Design notes

- Warm paper neutrals, charcoal ink, restrained blue accent, subtle umber studio notes
- Fraunces (display) + Source Sans 3 (body)
- Editorial layout; no skill bars, neon gradients, or resume-template grids

## License

Private portfolio content © Lauren White. Source structure may be reused with attribution for personal portfolios.
