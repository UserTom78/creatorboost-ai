# CreatorBoost AI

An AI-assisted toolkit for YouTube creators — titles, descriptions, hashtags, and scripts, generated in seconds and saved on your own device. No account, no server, deployable for free on GitHub Pages.

**Live tools today:** Title Generator · Description Generator · Hashtag Generator · Script Writer
**Scaffolded for tomorrow:** 12 more tools (tags, thumbnails, hooks, CTAs, outlines, and more) — see [`src/constants/tools.ts`](./src/constants/tools.ts).

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · React Hook Form + Zod · TanStack Query · Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

Other scripts:

```bash
npm run build       # type-check + production build to dist/
npm run preview     # preview the production build locally
npm run lint         # ESLint
npm run typecheck   # TypeScript, no emit
npm run format       # Prettier
```

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. Open `vite.config.ts` and set `REPO_NAME` to your actual repository name (e.g. `my-creatorboost-fork`). If you're deploying to `<username>.github.io` as the repo itself, set `base: '/'` instead.
3. In your repo's **Settings → Pages**, set **Source** to "GitHub Actions".
4. Push to `main`. The included workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) will install, lint, type-check, build, and deploy automatically.

You can also deploy manually from your machine:

```bash
npm run build
npm run deploy   # publishes dist/ to the gh-pages branch via the gh-pages package
```

The app uses `HashRouter` (URLs look like `/#/dashboard`) specifically so client-side routes resolve correctly on GitHub Pages' static hosting, which has no server-side rewrite rules.

## How generation works (no API key required)

Everything runs locally. `src/services/aiProvider.ts` exposes a single `aiProvider.generate(toolId, input)` call; today it's backed by `LocalTemplateProvider`, which builds results from deterministic templates in `src/services/generators/`. A `RemoteAPIProvider` stub is already wired up — point `VITE_AI_API_URL` (and route any API key through your own backend, never the client bundle) at a real LLM endpoint and flip one line in `aiProvider.ts` to switch the whole app over.

## Data storage

All generated content, favorites, and history are plain text, stored in `localStorage` via `src/services/storage.ts` (see that file for the swap-in path to IndexedDB if you outgrow the ~5MB limit). Nothing is uploaded anywhere. Users can export/import their full history as JSON from **Settings**, and clear it entirely at any time.

## Authentication

`src/services/auth.ts` defines an `AuthProvider` interface. Only a `GuestAuthProvider` is implemented today — every visitor is a local guest with a random ID, no sign-up. To add Firebase Auth, Supabase Auth, Clerk, or your own backend later: implement the interface in a new file, register it in the `providers` map, and flip `activeProviderKey`. No UI component imports a provider directly.

## Project structure

```
src/
  components/    # ui/ (buttons, cards, skeletons), layout/ (nav, footer)
  constants/     # tools.ts — the single source of truth for the tool catalog
  contexts/      # Theme, Toast, Auth
  hooks/         # useHistory, useClipboard
  layouts/       # RootLayout (nav + outlet + footer + mobile bottom nav)
  pages/         # one file per route
  services/      # aiProvider, auth, storage, generators/
  types/         # shared TypeScript types
```

## Environment variables (optional)

Only needed if you wire up `RemoteAPIProvider`:

```
VITE_AI_API_URL=https://your-backend.example.com/generate
```

Copy `.env.example` (create one if needed) to `.env` — Vite ignores `.env*` files via `.gitignore` by default.

## License

MIT — see [LICENSE](./LICENSE).
