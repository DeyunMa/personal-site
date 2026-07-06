# AGENTS.md

## Purpose

- This repo is Deyun Ma's static personal learning site.
- Agents should keep it content-first: Astro, TypeScript, MDX content collections, Tailwind CSS, Lucide icons, and Cloudflare Pages.

## Ownership

- This repo belongs to the `DeyunMa` GitHub account.
- Use `DeyunMa`, not `DeyunMa-1`, for repo operations such as commits, pushes, releases, and Cloudflare Pages setup.
- Keep repo-local Git author as `DeyunMa <121009814+DeyunMa@users.noreply.github.com>`.

## First Checks

- Inspect relevant local files before answering codebase questions or editing.
- Prefer `rg` and `rg --files` for search.
- Start from these files when routing work:
  - `README.md`: stack, commands, deployment shape.
  - `docs/tech-decisions.md`: technology choices and alternatives.
  - `docs/frontend-style.md`: frontend direction.
  - `docs/content-taxonomy.md`: content taxonomy.
  - `src/content/homepage/main.mdx`: configurable homepage content.

## Project Structure

| Path | Purpose |
|---|---|
| `src/pages/` | Astro routes, RSS, robots.txt |
| `src/layouts/` | Shared page layout and metadata |
| `src/components/` | Small reusable Astro components |
| `src/content.config.ts` | Content collection schemas |
| `src/content/homepage/` | Homepage frontmatter content |
| `src/content/writing/` | Markdown / MDX writing content |
| `src/styles/global.css` | Tailwind import, theme tokens, prose styles |
| `docs/` | Stable project docs and decisions |
| `public/` | Static assets; move to R2 only when volume or workflow requires it |

## Work Boundaries

- Keep changes minimal and scoped.
- Do not add backend code until a real form or server-side workflow exists; use Cloudflare Workers then.
- Do not introduce shadcn/ui until the site needs reusable interactive components such as forms, dialogs, menus, tabs, a course panel, or a project task board.
- Use `@lucide/astro` for UI icons. Keep the personal site logo as a small custom `Deyun Ma` mark, not a third-party logo set.
- Do not hardcode temporary community QR codes into the homepage. Use a stable placeholder or future `/community/` flow until a real durable entry exists.
- Do not revert unrelated user changes.
- Ask before destructive, credential-sensitive, production-impacting, or genuinely ambiguous actions.

## Technology Decisions

- When adding, replacing, or materially changing a dependency, framework, platform service, SDK, or UI library, update `docs/tech-decisions.md` in the same change.
- Record the chosen option, why it fits, alternatives considered, why they were not chosen, and when to revisit.
- Put detailed rationale in docs, not in this rules file.

## Commands

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Check | `npm run check` |
| Build | `npm run build` |

## Validation

- After non-trivial code changes, run `npm run check` and `npm run build`.
- For docs-only changes, run `git diff --check`.
- If validation cannot run, explain why and name the residual risk.

## Safety

- Never print or commit secrets.
- Use env var names such as `SITE` and `PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`, not literal secret values.
- Production deploys or Cloudflare configuration changes require explicit user approval.
