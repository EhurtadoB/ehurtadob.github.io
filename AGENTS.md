# Repository Guidelines

## Project Structure & Module Organization
- `src/js/`: Feature modules (`home.js`, `producto.js`, `render.js`, `fetchers.js`, `utils.js`, etc.).
- `src/css/`: Global styles (`theme.css`).
- `public/`: Static assets and JSON data served as-is (`assets/img/**`, `data/*.json`, `favicon.png`).
- Root HTML entry points: `index.html`, `producto.html`, `resultados.html`.
- Build output: `dist/` (do not edit; CI overwrites).

## Build, Test, and Development Commands
- `npm run dev` — Start Vite dev server with HMR.
- `npm run build` — Production build to `dist/`.
- `npm run preview` — Serve the production build locally.

Requirements: Node.js LTS; install deps with `npm ci` (CI uses it) or `npm install` locally.

## Coding Style & Naming Conventions
- JavaScript: ES modules, 2-space indentation, trailing commas where valid, single quotes preferred, camelCase for variables/functions, PascalCase for classes.
- Filenames: lower-kebab-case (e.g., `resultados.js`, `fetchers.js`).
- CSS: keep global tokens in `src/css/theme.css`; prefer BEM-like class names.
- Imports: use relative module paths within `src/js/`; avoid importing from `dist/`.
- No linter is configured; keep a clean, consistent style. If adding tooling, prefer Prettier + ESLint (flat config).

## Testing Guidelines
- No test runner is configured. For changes affecting UI or data loading, add manual smoke checks via `npm run preview` and validate routes/pages (`index.html`, `producto.html`, `resultados.html`).
- If introducing tests, place them under `tests/` and use filename pattern `*.spec.(js|ts)`.

## Commit & Pull Request Guidelines
- Use Conventional Commits where possible: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`, `build:`.
- Keep commits focused; one logical change per commit.
- PRs must include: concise description, linked issue (if any), before/after notes or screenshots for UI changes, and testing steps.

## CI/CD & Deployment
- GitHub Actions workflow (`.github/workflows/deploy.yml`) builds on pushes to `main` and deploys `dist/` to `gh-pages`.
- Break the build locally before pushing: run `npm ci && npm run build`.

## Security & Configuration Tips
- Do not commit secrets; Vite reads env from `.env*` (none present). If needed, use repo secrets and `import.meta.env`.
- Treat `public/data/*.json` as user-visible; validate any schema changes and update consumers in `src/js/*` accordingly.
