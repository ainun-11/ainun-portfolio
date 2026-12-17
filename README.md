# Ainun — Beneath the Surface

A responsive Next.js portfolio for Atika Hossain Ainun, with original mascot artwork, research and project sections, a personal corner, and the optional Bubble Munch game.

## Local development

With Node.js 22 or later installed:

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`. Geist and Cormorant Garamond are bundled locally, with their OFL licenses in `public/fonts`; builds no longer require Google Fonts network access.

A portable Node.js runtime is already available locally in `.local/node-v22.24.0-win-x64`. If Node is not on your Windows PATH:

```powershell
$env:PATH = "$PWD\.local\node-v22.24.0-win-x64;$env:PATH"
npm.cmd run dev
```

## Content

Edit `src/content/portfolio.ts`. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for profiles, CV, publications, projects, books, games, and poetry. Missing profile links are hidden. No backend or credentials are required.

## Deploy to Vercel

Push this project to a personal GitHub repository, then import it at https://vercel.com/new using a free Hobby account for personal, non-commercial use.

- Framework preset: Next.js
- Root directory: `./`
- Node.js version: 22.x (also specified in `package.json`)
- Build command: `npm run build`
- Output directory: leave the Next.js default
- Environment variables: none required

Click Deploy to get a `vercel.app` address. Subsequent pushes to the production branch trigger a new deployment automatically. Keep `.local`, `node_modules`, `.next`, `.vercel`, and environment files out of Git; `.gitignore` already excludes them.

## Checks

```sh
npm run lint
npm run build
npx playwright test
```

Browser tests use installed Google Chrome and expect a server at http://127.0.0.1:3000. They cover desktop, tablet, mobile, accessibility, keyboard and pointer gameplay, reduced motion, filtering, and bookshelf selection. Screenshots and traces go to `.local/`.
