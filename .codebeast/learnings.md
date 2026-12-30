<!-- source-commit: d0a7daf3b92ee7a56ca9f704a87ea825ff3297d4 -->
# Repo learnings

## Gotchas
- This repo has **no `yarn.lock`** and the pinned `.yarn/releases/yarn-3.2.4.cjs` is not tracked in git. A fresh clone can't run `yarn` until a yarn 3.2.4 binary is provided. Workaround from repo root: `corepack prepare yarn@3.2.4 --activate` then run yarn as `YARN_IGNORE_PATH=1 node ~/.cache/node/corepack/v1/yarn/3.2.4/yarn.js <cmd>` (the `YARN_IGNORE_PATH` skips the missing `yarnPath`).
- Because there is no `yarn.lock`, `yarn install` resolves the newest range-matching transitive deps, which drift away from the Docusaurus 2.4.3 toolchain and break `yarn build`. Observed failures on a fresh install:
  - `Cannot find module 'webpack/lib/ContextReplacementPlugin'` → webpack resolved to 5.114.x, which moved that file to `lib/context/`. Fix: pin webpack to `5.88.2` (lax `ProgressPlugin` option validation that webpackbar relies on). webpack ≥5.100 rejects webpackbar's extra `ProgressPlugin` options with a `ValidationError`.
  - `"./dist/cytoscape.umd.js" is not exported … from package cytoscape` → mermaid 9.4.3 imports the umd build, but cytoscape's `exports` map only exposes it under the `require` condition, not `import`/`webpack`. Build runs in an ESM condition set, so it fails.
  - swc ≥1.4 (resolves to 1.15.x) rejects a bare `>` in JSX text (e.g. `<i>Embed Settings -> PWA </i>` in `docs/accessing-apps/public-access.md`, `docs/building-apps-concepts/pwa-apps.md`) with `Unexpected token. Did you mean {'>'}`. The 2.4.3-era build used an older `@swc/core` (~1.3.x) that tolerates it. These `.md` files are committed and render on the live site, so the failure is toolchain drift, not a content bug.
- `.md` files under `docs/` are compiled as MDX (`@mdx-js/mdx@1.6.22`) then JSX→JS via `swc-loader`. A raw `>` or `<` in prose inside an HTML/JSX tag is the usual source of `Unexpected token` build errors — escape as `&gt;`/`&lt;` or wrap in `{'>'}`.
- The `node@npm:21.7.3` dev dependency fails its build/preinstall step under yarn; this is harmless and does not block `docusaurus build`.
- Broken intra-doc links are `onBrokenLinks: 'warn'` (don't fail the build); they print as `-> linking to …` lines. Grep the build log for them rather than trusting a green exit code.
