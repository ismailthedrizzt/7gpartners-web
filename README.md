# 7G Partners — website

Marketing site for 7G Partners, built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — ESLint

## Editing content

All copy (company name, contact details, services, sectors, stats) lives in
`src/content/site.ts`. Change it there and every section updates — no component
edits needed. Contact form submissions open the visitor's email client via
`mailto:`; swap in a form backend or API route when one is available.
