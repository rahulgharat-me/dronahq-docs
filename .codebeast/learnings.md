<!-- source-commit: 35fa14474da89984881b0ab359a2358a20b77d13 -->
# Repo learnings

## Gotchas
- Acceptance here runs `npm install` + `npm run build` even though CLAUDE.md pins Yarn 3; both work because `package-lock.json` is committed alongside the Yarn config. Build the site with `npm run build` from repo root.
- `npm run build` = `docusaurus build`; it is slow (full static build of the whole site) — budget several minutes, don't assume a hang.
- Dependency drift breaks the build on Docusaurus 2.4.3 — the `^` ranges resolve to versions too new for it. `package.json` `overrides` pin the fixes; keep them:
  - webpack must be pinned (`5.88.2`). webpack >= ~5.100 added a `compiler.hooks.validate` schema check of `ProgressPlugin.options`; bundled `webpackbar@5.0.2` stores its own `{name,color,reporters}` there → `ValidationError: Progress Plugin ... unknown property 'name'` at compiler creation, before any page compiles.
  - `cytoscape` must be pinned (`3.23.0`, what `mermaid@9.4.3` wants). Newer cytoscape's `exports` field hides `./dist/cytoscape.umd.js` → `Module not found` from `@docusaurus/theme-mermaid`.
  - `@swc/core` must stay at exact `1.3.23` in devDependencies (npm refuses an `overrides` entry for a direct dep — `EOVERRIDE`). Newer `@swc/core` rejects `->` in JSX text that MDX v1 emits (`docs/**/*.md` with `<figcaption>...-></figcaption>`) → `Unexpected token. Did you mean {'>'}`.
- `onBrokenLinks: 'warn'` — the build prints a long "Broken link" list and still exits 0. Success is the final `[SUCCESS] Generated static files` line, not the absence of warnings.
- Broken links / markdown / duplicate routes are `onBrokenLinks: 'warn'`, so a bad internal link does NOT fail the build — it only prints a warning. Grep the build log for `Broken link` to catch mistakes in `.mdx` cross-references.
- Voice API reference lives in `docs-agents/voice-agent/api/*.mdx` (served at `/agents/...`), NOT `docs/`. The same facts are authored twice: the DronaHQ product repo ships a terser `docs/docusaurus/*.md`, and this public site has the fuller `.mdx` — mirror behavior facts between them by hand; they are not generated from each other.
