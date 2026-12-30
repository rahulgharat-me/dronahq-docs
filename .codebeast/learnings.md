<!-- source-commit: 35fa14474da89984881b0ab359a2358a20b77d13 -->
# Repo learnings

## Gotchas
- `npm run build` (Docusaurus full site build) is the real test gate — there is no unit test suite. It takes several minutes (~5 min each for client + server); let it run to exit 0.
- The committed `package-lock.json` resolves transitive deps far newer than this 2023-era Docusaurus 2.4.3 project tolerates, so a fresh `npm install && npm run build` fails. Pin them in `package.json` to build:
  - `webpack` → `overrides` `5.88.2`: 5.100+ `ProgressPlugin` validates `this.options`, which `webpackbar@5.0.2` overwrites after `super()` → "Progress Plugin ... unknown property 'name'".
  - `@swc/core` devDependency → `1.3.107`: swc 1.15 rejects a bare `>` in JSX text (e.g. `->` in `.md`/`.mdx` content) with "Unexpected token. Did you mean `{'>'}`"; 1.3.x tolerates it.
  - `cytoscape` → `overrides` `3.23.0`: 3.3x adds an `exports` map that hides `./dist/cytoscape.umd.js` under the import condition → mermaid "Module not found" during the client bundle.
- Broken links / markdown / duplicate routes are `warn`, not throw — a green build can still hide a bad cross-doc link. Scan the build log for `Broken link` warnings when you touch `/agents/...` paths.
- `.md.wip` / `.mdx.wip` / `.wip` files are excluded from the build and never render — don't rely on editing one to change the live site.
- Agents docs live under `docs-agents/` served at `/agents`; internal links must be absolute `/agents/voice-agent/...` (not relative), matching the existing pages.
