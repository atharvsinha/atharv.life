# atharv.life

Live at [atharv.life](https://atharv.life). Portfolio of Atharv Sinha, Senior Full-Stack Engineer, remote from India.

## Editing content

Every word on the site lives in `lib/content.ts`. It must match the master resume in
`public/Atharv_Sinha_Resume.pdf`. Don't add numbers that aren't on the resume
or confirmed by Atharv (those are listed at the top of the file).

When content changes, bump `lastModified` in `app/sitemap.ts`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Fonts: Archivo (wide cut) for headlines and numbers, Bricolage Grotesque for reading, Familjen Grotesk italic for the title in the nav bar (via `next/font`)
- Fully static: every route is prerendered

## SEO

- Metadata, canonical URLs and Open Graph in `app/layout.tsx`, `app/resume/page.tsx` and `app/work/[slug]/page.tsx`
- JSON-LD (`WebSite`, `ProfilePage`, `Person`) in `app/layout.tsx`
- Social card: `app/opengraph-image.jpg`, a 1200×630 screenshot of `assets/og.html`
- `app/sitemap.ts`, `app/robots.ts`

## Develop

```bash
pnpm install
pnpm dev
```

## License

All rights reserved © Atharv Sinha
