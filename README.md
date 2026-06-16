# Ansal Antony — Portfolio

Personal portfolio site for Ansal Antony, a mobile application developer based in Stockholm, Sweden. Built as a fast, statically generated, fully internationalized single-page site.

🔗 **Live:** _add your deployment URL here_

## Features

- **Bilingual** — English and Swedish, powered by [`next-intl`](https://next-intl.dev) with all copy externalized to `messages/`.
- **Light / dark theme** — system-preference aware with no flash on load and a manual toggle.
- **Statically generated** per locale for fast loads and easy hosting.
- **Animated** section reveals via [`framer-motion`](https://www.framer.com/motion/).
- **Resume downloads** in PDF and Word formats.

## Tech stack

| Area | Tool |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| i18n | [next-intl](https://next-intl.dev) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Language | TypeScript |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/portfolio ](http://localhost:3000/portfolio). The site redirects to the default locale (`/en`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  app/[locale]/        Localized routes (layout + page)
  components/          Section + UI components (Hero, Projects, ThemeToggle, …)
  i18n/                next-intl routing and request config
  proxy.ts             Locale middleware
messages/              Translations (en.json, sv.json)
public/resume/         Downloadable CV files
```

## Editing content

All visible text lives in `messages/en.json` and `messages/sv.json`. Keep the two files in sync — every key in one must exist in the other.

## Deployment

Optimized for [Vercel](https://vercel.com/new). Any host that supports Next.js 16 will work.
