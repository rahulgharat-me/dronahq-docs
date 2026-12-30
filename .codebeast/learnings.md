# Repo learnings

## Gotchas
- The pinned Yarn release `.yarn/releases/yarn-3.2.4.cjs` is now checked in (it is un-ignored in `.gitignore`); if it ever goes missing again `yarn <cmd>` dies with "yarn-path ... doesn't exist" — restore it by copying Corepack's cached copy: `cp "$(dirname "$(corepack yarn --version >/dev/null 2>&1; echo /root/.cache/node/corepack/v1/yarn/3.2.4)")/yarn.js" .yarn/releases/yarn-3.2.4.cjs` (or simply `cp /root/.cache/node/corepack/v1/yarn/3.2.4/yarn.js .yarn/releases/yarn-3.2.4.cjs`).
- No `yarn.lock` is committed (it is gitignored); the tracked lockfile is `package-lock.json`. `yarn build`/`yarn run <script>` needs a Yarn-owned install first (it errors `Couldn't find the node_modules state file` if `node_modules` came from `npm`). Run `yarn install` once (regenerates `yarn.lock` + `.yarn/install-state.gz` locally), then `yarn build`.
- The dependency tree resolves far newer than Docusaurus 2.4.3's toolchain supports; three packages are pinned via `"resolutions"` in `package.json` (`webpack` 5.88.2, `@swc/core` 1.3.100, `cytoscape` 3.23.0) so `yarn install` picks era-compatible versions. Do not remove those pins. Symptoms if they regress:
  - webpack ≥5.106 → `ProgressPlugin ... unknown property 'name'/'color'/'reporters'`: new webpack validates `this.options`, which `webpackbar@5.0.2` overwrites. Fix: webpack 5.88.2.
  - webpack 5.114.x also lacks the top-level `lib/ContextReplacementPlugin.js` shim theme-classic requires → `Cannot find module 'webpack/lib/ContextReplacementPlugin'`.
  - `@swc/core` ≥1.15 (swc-loader) is strict about a bare `>` in JSX text and fails pages like `docs/building-apps-concepts/pwa-apps.md` (`-> PWA`) with `Unexpected token. Did you mean {'>'}`. Fix: @swc/core 1.3.100.
  - new `cytoscape` → `"./dist/cytoscape.umd.js" is not exported` (mermaid theme). Fix: cytoscape 3.23.0.
- The `node@^21.1.0` dependency's preinstall script fails under Yarn (`Cannot find module .../node/bin/node`) and aborts `yarn install`. It is disabled via `"dependenciesMeta": { "node": { "built": false } }` in `package.json`; keep that entry.
- `yarn build` is the acceptance gate for doc edits; broken links/markdown are `warn`, not errors (`onBrokenLinks: 'warn'`), so scan the build log for warnings naming your edited page rather than trusting exit code alone. A clean build ends with `[SUCCESS] Generated static files in "build"`.
- `.wip`-suffixed files (`.md.wip`, `.mdx.wip`, `.wip`) are excluded from `docs`/`docs-agents` builds and won't render.
- Three independent doc plugin instances (`/`, `/agents`, `/wiki`) each have their own `sidebars*.js`.
- Voice-agent changelog content lives in `static/files/agents-changelog.json` (newest entry first), separate from the Markdown under `docs-agents/`.
