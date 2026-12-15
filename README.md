# atharv.life

Live at [atharv.life](https://atharv.life). Portfolio of Atharv Sinha, Senior Full-Stack Engineer, remote from India.

## Editing content

Every word on the site lives in `lib/content.ts`. It must match the master resume in
`public/Atharv_Sinha_Resume.pdf`. Don't add numbers that aren't on the resume.

When content changes, bump `lastModified` in `app/sitemap.ts`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Fonts: Fraunces, Jost, DM Mono (via `next/font`)
- Fully static: every route is prerendered

## SEO

- Metadata, canonical URLs and Open Graph in `app/layout.tsx` and `app/resume/page.tsx`
- JSON-LD (`WebSite`, `ProfilePage`, `Person`) in `app/layout.tsx`
- Generated social card: `app/opengraph-image.tsx` (portrait from `assets/og-portrait.jpg`)
- `app/sitemap.ts`, `app/robots.ts`

## Develop

```bash
pnpm install
pnpm dev
```

## License

All rights reserved © Atharv Sinha
