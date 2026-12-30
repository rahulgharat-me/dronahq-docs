<!-- source-commit: 35fa14474da89984881b0ab359a2358a20b77d13 -->
# Repo learnings

## Gotchas
- `static/files/agents-changelog.json` is >256KB — the Read tool refuses the whole file; read the top with `offset`/`limit` and prepend new entries at index 0.
- Changelog entries are pretty-printed with 2-space indent; each card `type` is a lowercase slug (`added`, `improved`) while `title` is the display label (`Added`, `Enhanced`). Match it or the entry still parses but looks off.
- The pinned Yarn binary (`.yarn/releases/yarn-3.2.4.cjs`) is NOT committed, so `yarn`/corepack fails with "specified location doesn't exist". Build with `npm install && npm run build` instead (README was migrated to npm).
- The committed `package-lock.json` has drifted far past what Docusaurus 2.4.3 needs, so a fresh `npm run build` fails in a chain. Fixes applied in `package.json` (keep them):
  - `webpack` pinned to `5.88.2` via `overrides` — `5.106.1` adds a `hooks.validate` re-check that rejects `webpackbar@5.0.2`'s options (symptom: `ProgressPlugin ... unknown property 'name'/'color'/'reporters'`).
  - `@swc/core` pinned to exact `1.3.23` (direct devDep, not override — `^1.3.23` resolves to 1.15.x) — newer swc rejects bare `>` in JSX text from MDX (symptom: `Unexpected token. Did you mean {'>'} or &gt;` in `pwa-apps.md`).
  - `cytoscape` pinned to `3.23.0` via `overrides` — 3.33.x's `exports` only exposes `dist/cytoscape.umd.js` under `require`, but `mermaid@9.4.3` imports it as ESM (symptom: `"./dist/cytoscape.umd.js" is not exported under the conditions`).
- Broken-link / markdown warnings in the build log are non-fatal (`onBrokenLinks: warn`); build still exits 0 and prints `[SUCCESS] Generated static files`.
