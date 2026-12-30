# Repo learnings

## Gotchas
- `npm run build` on a fresh `npm install` fails at webpack init — `ValidationError: Progress Plugin ... options object that does not match the API schema`. Cause: npm resolves `webpack ^5.x` to 5.106+, which validates `ProgressPlugin.this.options`, but `webpackbar@5.0.2` (via Docusaurus `LogPlugin`) overwrites `this.options` with non-schema fields. Fix: pin webpack to `5.105.0` (last version without that validation) in `overrides` + `resolutions`.
- After the webpack fix, the build then fails with `x Unexpected token. Did you mean {'>'} or &gt;?` in several `docs/**.md` files (e.g. `->` inside `<figcaption>`). Cause: the jsLoader is swc-loader (`docusaurus.config.js`), and npm resolves `@swc/core ^1.3.23` to 1.15+, whose JSX parser rejects a bare `>` in JSX text that older swc accepted. Fix: pin `@swc/core` to `1.3.107` (direct dep — must change the dep itself; npm `overrides` refuses to override a direct dependency with `EOVERRIDE`).
- Build also fails with `"./dist/cytoscape.umd.js" is not exported ... (exports field)` from mermaid→cytoscape. Cause: cytoscape 3.26+ added a restrictive `exports` field; mermaid 9.4.3 imports the umd path directly. Fix: pin `cytoscape` to `3.25.0` in `overrides`/`resolutions`.
- These three pins are only needed because the committed `package-lock.json` resolves `^` ranges to versions far newer than Docusaurus 2.4.3 expects. Keep them until the site is upgraded.
- Heading anchors are slugified: `### Indian numbers (+91)` becomes `#indian-numbers-91` (the `+`/`()` are dropped). For an in-page link, pin an explicit id with `{#my-anchor}`.
- `onBrokenLinks: warn` (not throw) — a dead link still exits 0. Grep the build log for `linking to` / `Broken link` to catch regressions.
- `.wip`-suffixed files are excluded from the build and won't render.
