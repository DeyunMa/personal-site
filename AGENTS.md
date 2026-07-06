# AGENTS.md

## Project Rules

- This repo belongs to the `DeyunMa` GitHub account.
- Use `DeyunMa`, not `DeyunMa-1`, for repository operations such as commits, pushes, releases, and Cloudflare Pages setup.
- Keep repo-local Git author as `DeyunMa <121009814+DeyunMa@users.noreply.github.com>`.
- First version is static frontend only: Astro, TypeScript, Markdown/MDX content collections, plain CSS, and Cloudflare Pages.
- Do not add a backend until a real form or server-side workflow exists; use Cloudflare Workers then.
- Keep images in `public/` for now. Move to Cloudflare R2 only when asset volume or workflow requires it.

## Development

- Prefer small, direct changes over new abstractions.
- Run `npm run check` and `npm run build` after non-trivial code changes.
- Do not introduce Tailwind CSS unless styling complexity makes plain CSS costly.

