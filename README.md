# Personal Site

Static personal site for Deyun Ma.

## Stack

- Astro + TypeScript
- Markdown / MDX via Astro Content Collections
- Tailwind CSS
- Lucide icons
- `@astrojs/sitemap`
- `@astrojs/rss`
- Cloudflare Web Analytics
- Cloudflare Pages

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
```

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables:
  - `SITE`: canonical site URL, for example `https://deyunma.com`
  - `PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`: Cloudflare Web Analytics token

No backend is included in the first version.

## Content

- Homepage content: `src/content/homepage/main.mdx`
- Articles: `src/content/writing/*.mdx`
- Technical decisions: `docs/tech-decisions.md`
