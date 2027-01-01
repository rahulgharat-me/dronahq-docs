<!-- source-commit: a61d4def0bc3e7c99374e02699cd0628217ceb47 -->
# Repo learnings

## Gotchas
- No `yarn.lock` and `.yarn/releases/yarn-3.2.4.cjs` is missing, so the Yarn-3 path in `.yarnrc.yml` / CLAUDE.md cannot run in a fresh clone. `corepack yarn` also fails (it honors the missing `yarnPath`). Fall back to `npm install` (there is a `package-lock.json`).
- A fresh `npm install` resolves transitive build tools far newer than Docusaurus 2.4.3 expects, which breaks `npm run build` in three independent ways. Pin these (a plain `npm install <pkg>@<ver> --save=false` is enough — node_modules persists in the worktree):
  - `webpack` resolves to 5.106.x → `webpackbar@5.0.2` passes `{name,color,reporters,reporter}` to webpack's `ProgressPlugin`, which newer webpack rejects (`ValidationError: ... unknown property 'name'`). Fix: `npm install webpack@5.89.0 --save=false`.
  - `@swc/core` resolves to 1.15.x (from `^1.3.23`) and rejects `->` inside JSX text emitted by MDX → committed pages fail to compile (`Unexpected token. Did you mean {'>'}`), e.g. `docs/accessing-apps/public-access.md`, `docs/building-apps-concepts/pwa-apps.md`. Fix: `npm install @swc/core@1.3.100 --save=false`.
  - `cytoscape` resolves to 3.33.x, which drops the `./dist/cytoscape.umd.js` export that `mermaid@9.4.3` (via `@docusaurus/theme-mermaid`) imports → `Module not found: "./dist/cytoscape.umd.js" is not exported`. Fix: `npm install cytoscape@3.23.0 --save=false`.
  - Installing any one of these re-resolves the others to latest, re-breaking the build. Install all three in a single command: `npm install webpack@5.89.0 @swc/core@1.3.100 cytoscape@3.23.0 --save=false`.
- `npm run build` runs `docusaurus build`; client compile alone takes ~5 min. Budget several minutes per build.
- Broken links / markdown / duplicate routes are `onBrokenLinks: warn` (not throw), so `npm run build` exits 0 while printing many pre-existing broken-link warnings in `wiki/`, `legal/`, `reference/`, `self-hosted-deployment/` pages. When checking a specific page, grep the build log for that page's path rather than trusting the exit code alone.
