<!-- source-commit: 35fa14474da89984881b0ab359a2358a20b77d13 -->
# Repo learnings

## Gotchas
- The /agents-changelog route 301-redirects to the trailing-slash URL and renders its cards client-side from static/files/agents-changelog.json; the a11y snapshot exposes only the heading and curl returns a card-less shell, so verify changelog content from a rendered screenshot/video frame, not snapshot or curl.
- `npm run build` (Docusaurus full site build) is the real test gate — there is no unit test suite. It takes several minutes (~5 min each for client + server); let it run to exit 0.
- A fresh `npm install && npm run build` fails because the committed `package-lock.json` resolves `^` ranges to versions far newer than this 2023-era Docusaurus 2.4.3 project tolerates. Pin them in `package.json` (`overrides` + `resolutions`) to build:
  - `webpack` → `5.105.0` (last version without the validation): 5.106+ `ProgressPlugin` validates `this.options`, which `webpackbar@5.0.2` (via Docusaurus `LogPlugin`) overwrites with non-schema fields → `ValidationError: Progress Plugin ... options object that does not match the API schema`.
  - `@swc/core` devDependency → `1.3.107`: the jsLoader is swc-loader (`docusaurus.config.js`), and `@swc/core` 1.15+ rejects a bare `>` in JSX text (e.g. `->` inside `<figcaption>` in `.md`/`.mdx`) with `Unexpected token. Did you mean {'>'} or &gt;?`; 1.3.x tolerates it. Must change the direct dep itself — npm `overrides` refuses to override a direct dependency with `EOVERRIDE`.
  - `cytoscape` → `3.25.0`: cytoscape 3.26+ added a restrictive `exports` field that hides `./dist/cytoscape.umd.js`, which mermaid 9.4.3 imports directly → `"./dist/cytoscape.umd.js" is not exported ... (exports field)` during the client bundle.
  - Keep these pins until the site is upgraded.
- Heading anchors are slugified: `### Indian numbers (+91)` becomes `#indian-numbers-91` (the `+`/`()` are dropped). For an in-page link, pin an explicit id with `{#my-anchor}`.
- `onBrokenLinks: warn` (not throw) — broken links / markdown / duplicate routes are warnings, so a green build can still hide a bad cross-doc link. Grep the build log for `linking to` / `Broken link` to catch regressions, especially when you touch `/agents/...` paths.
- `.md.wip` / `.mdx.wip` / `.wip` files are excluded from the build and never render — don't rely on editing one to change the live site.
- Agents docs live under `docs-agents/` served at `/agents`; internal links must be absolute `/agents/voice-agent/...` (not relative), matching the existing pages.
- Voice API reference lives in `docs-agents/voice-agent/api/*.mdx` (served at `/agents/...`), NOT `docs/`. The same facts are authored twice: the DronaHQ product repo ships a terser `docs/docusaurus/*.md`, and this public site has the fuller `.mdx` — mirror behavior facts between them by hand; they are not generated from each other.
- `static/files/agents-changelog.json` is >256KB — the Read tool refuses the whole file; read the top with `offset`/`limit` and prepend new entries at index 0.
- Changelog entries are pretty-printed with 2-space indent; each card `type` is a lowercase slug (`added`, `improved`) while `title` is the display label (`Added`, `Enhanced`). Match it or the entry still parses but looks off.
- The pinned Yarn binary (`.yarn/releases/yarn-3.2.4.cjs`) is NOT committed, so `yarn`/corepack fails with "specified location doesn't exist". Build with `npm install && npm run build` instead (README was migrated to npm).
