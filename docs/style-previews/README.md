# Style Previews

## Files

- `reference-01-learning-map.png`: original learning-map direction.
- `reference-03-open-source-community.png`: original open-source/community direction.
- `proposed-70-learning-map-30-community.png`: first blend; too heavy, closer to product platform.
- `proposed-light-learning-map-community.png`: current preferred blend.
- `proposed-full-homepage.png`: full homepage expansion based on the preferred first viewport.

## Current Preferred Direction

Use `proposed-light-learning-map-community.png` as the working visual reference.

Reason:

- Keeps the learning-map structure as the main story.
- Shows only three topic pillars: 编程知识、开源项目、云上设施.
- Keeps community as a light bottom strip, not a full product module.
- Feels closer to a personal guide than an education platform.

Implementation notes:

- First screen should not include search, stats, latest posts, QR code, or a large student illustration.
- Primary CTA can be `开始学习路线`; community CTA should be secondary.
- Top navigation should stay short.
- The site can add project cards and larger community modules later, below the first viewport.

## Implementation Status

The homepage now follows this direction:

- `src/layouts/BaseLayout.astro`: simplified header navigation.
- `src/pages/index.astro`: first viewport built around identity, learning map, and light community strip.
- `src/content/homepage/main.mdx`: configurable homepage content.
- `src/components/SiteLogo.astro`: custom site logo mark.
- `src/components/Icon.astro`: Lucide icon mapper for MDX-configured icon names.
- `src/styles/global.css`: Tailwind theme colors extended for teal, amber, and blue accents.

## Full Homepage Direction

Use `proposed-full-homepage.png` when expanding the homepage beyond the first viewport.

Recommended section order:

1. Header
2. First viewport: identity, learning map, light community strip
3. 最近更新
4. 学习路径
5. 项目实践 + 云上设施
6. 加入学习社群
7. Footer

Keep the implementation lighter than the preview where possible: fewer project cards, fewer labels, and no dense dashboard metrics.
