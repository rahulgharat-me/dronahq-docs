<!-- source-commit: a61d4def0bc3e7c99374e02699cd0628217ceb47 -->
# Repo learnings

## Gotchas
- The committed lockfile drifts transitive deps to latest, which breaks the Docusaurus 2.4.3 build. Symptoms on a fresh `npm install`/`npm ci`: (1) `ProgressPlugin ... does not match the API schema` (webpack ≥5.106 revalidates `webpackbar`'s options), (2) MDX `Unexpected token. Did you mean {'>'}` on `->` in JSX text (`@swc/core` ≥1.15 is stricter), (3) `./dist/cytoscape.umd.js is not exported` (cytoscape ≥3.30 exports field). Fix is pinned in `package.json`: `overrides` webpack `5.97.1` + cytoscape `3.29.2`, and a direct `@swc/core` `1.3.107`. Keep these pins or the build fails before it compiles content.
- Yarn 3 is the declared package manager but `.yarn/releases/yarn-3.2.4.cjs` is not present and there is no committed `yarn.lock`; a fresh `yarn install` also drifts to latest and its `node@21` build step fails. Build with `npm install` (or `npm ci`) from repo root.
- `sidebar_position` accepts floats — use values like `1.1` / `4.5` to slot a new doc between existing pages without renumbering (and thus editing) sibling files you don't own.
- Docs links between pages resolve against the source path and must include the `.md`/`.mdx` extension, e.g. `../overview.md#anchor`; heading anchors are the lowercased, hyphenated heading text.
- `docs-agents/` is its own Docusaurus plugin instance served at `/agents` with `sidebarsAgents.js` — category order comes from `_category_.json` `position`, page order from each file's `sidebar_position`.
- `yarn build` / `npm run build` runs a full static build of all three doc sets; broken links only `warn` (don't fail), so read the build log for link/MDX warnings on pages you changed.
