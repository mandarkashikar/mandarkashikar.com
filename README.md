# mandark.dev

My personal site: a portfolio plus a blog on agentic commerce.

Built with Next.js (Pages Router), TypeScript and Tailwind CSS. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

```
pages/
  index.tsx        # home / portfolio
  blog/index.tsx   # blog archive
  blog/[day].tsx   # individual lesson pages (SSG)
public/
  data/            # lesson content as JSON
styles/            # global CSS
```

## Content

The blog hosts a series of short lessons on agentic commerce for product managers. Lesson content lives in `public/data` as JSON and renders through the blog pages.

## License

Personal project. Code is here to read; please do not reuse the written content without asking.
