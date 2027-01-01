<!-- source-commit: a61d4def0bc3e7c99374e02699cd0628217ceb47 -->
# Repo learnings

## Gotchas

- The /agents-changelog page (src/pages/agents-changelog.tsx) renders cards client-side from static/files/agents-changelog.json; the browser accessibility snapshot exposes only the 'Changelog' heading, not the entry cards, so verify card text against the JSON data file plus a screenshot.
- **`yarn` can't run:** `.yarnrc.yml` sets `yarnPath: .yarn/releases/yarn-3.2.4.cjs`, but that binary is not committed and is absent on a fresh clone/worktree, so every `yarn …` fails with `"yarn-path" option … doesn't exist` (corepack can't take over because yarnPath wins). Use `npm install` + `npm run build` instead — `package-lock.json` is committed.

- **`npm install` resolves build-tool deps far newer than the pinned Docusaurus 2.4.3 toolchain (2023-era), and three of them break `npm run build`.** Fixed by pinning in `package.json` (`overrides` for transitive, direct dep for `@swc/core`); keep these pins:
  - `webpack` → `5.101.3`. Symptom: `ValidationError: … Progress Plugin … unknown property 'name'/'color'/'reporters'/'reporter'`. Cause: webpack ≥5.102 re-validates `this.options` in `ProgressPlugin.apply`, but `webpackbar@5.0.2` overwrites `this.options` with its own `{name,color,reporters,reporter}`. Any webpack ≤5.101.3 lacks that re-validation.
  - `@swc/core` → `1.3.100` (direct devDependency; can't be set via `overrides` — npm raises `EOVERRIDE` for direct deps). Symptom: `x Unexpected token. Did you mean \`{'>'}\`` on `.md` pages containing a literal `->` in JSX text (e.g. `<i>Embed Settings -> PWA </i>`). Cause: `@swc/core` ≥1.4 is strict about a bare `>` in JSX children; 1.3.x tolerates it.
  - `cytoscape` → `3.23.0`. Symptom: `ERR_PACKAGE_PATH_NOT_EXPORTED … ./dist/cytoscape.umd.js … cytoscape`. Cause: cytoscape ≥3.30 added a restrictive `exports` field; `mermaid@9.4.3` (pulled by `@docusaurus/theme-mermaid`, enabled via `markdown.mermaid: true`) requires the UMD path directly.

- **`npm run build` is slow (~10+ min)** — it runs a full production build. Budget for it; don't assume a hang.

- **Broken-link / markdown warnings are non-fatal:** `onBrokenLinks`/`onBrokenMarkdownLinks`/`onDuplicateRoutes` are `warn`. A build log full of `-> linking to …` lines still ends in `[SUCCESS]` and exit 0. MDX/JSX compile errors, by contrast, are fatal.

- **MDX/JSX strictness in `.md` files:** every `.md`/`.mdx` under `docs/`, `docs-agents/`, `wiki/` is compiled as JSX. Never put a raw `->` (or other bare `>`/`<`) inside JSX element text or it fails to compile — write it in a backtick span or escape it.

- `sidebar_position` accepts floats — use values like `1.1` / `4.5` to slot a new doc between existing pages without renumbering (and thus editing) sibling files you don't own.

- Docs links between pages resolve against the source path and must include the `.md`/`.mdx` extension, e.g. `../overview.md#anchor`; heading anchors are the lowercased, hyphenated heading text.

- `docs-agents/` is its own Docusaurus plugin instance served at `/agents` with `sidebarsAgents.js` — category order comes from `_category_.json` `position`, page order from each file's `sidebar_position`.

- Voice-agent call-log docs live in two linked files that must stay consistent: builder page `docs-agents/voice-agent/builder/call-logs.md` and API reference `docs-agents/voice-agent/api/calls.mdx`. End-reason vocabulary and field meanings are duplicated across both — edit both when either changes.
