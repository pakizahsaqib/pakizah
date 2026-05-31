# Pakizah Saqib — Personal Website

Personal website for a full-stack product engineer, styled after the [shadcn design dev portfolio template](https://shadcndesign-dev-portfolio-template.vercel.app/). Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **shadcn/ui** (Button component + design tokens)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before Deploying

1. **Resume** — Add your resume PDF to `public/resume.pdf`
2. **Links** — Update GitHub and LinkedIn URLs in `src/data/site.ts`
3. **Domain** — Set `siteConfig.url` in `src/data/site.ts` to your production domain
4. **Project links** — Update `href` values in the `projects` array
5. **Screenshots** — Replace CSS mockups in `src/components/visuals/product-mockups.tsx` with real product images when available

## Deploy on Vercel

```bash
npx vercel
```

Or connect the repository to [Vercel](https://vercel.com) for automatic deployments.

## Project Structure

```
src/
├── app/              # Next.js app router, layout, SEO
├── components/
│   ├── layout/       # Header, footer
│   ├── motion/       # Framer Motion wrappers
│   ├── sections/     # Page sections
│   ├── ui/           # shadcn/ui components
│   └── visuals/      # Product mockups
├── data/
│   └── site.ts       # All site content (edit here)
└── lib/
    └── utils.ts
```

## Customization

All copy, links, and project data live in `src/data/site.ts`. Update that file to change content without touching components.
