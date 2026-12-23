# Repo learnings

## Gotchas
- The /all-changelog route crashes client-side ('This page crashed.') in the served production build even on an unchanged tree. SSR emits only the page shell; all-changelog.tsx fetches /files/changelogData.json in a useEffect and renders ChangelogCard client-side, so the failure surfaces after hydration. The backing changelogData.json still serves 200 and is intact — verify changelog content via the JSON file, not the rendered page.
- `yarn` is NOT on PATH and the pinned release binary is NOT committed: `.yarnrc.yml`
  sets `yarnPath: .yarn/releases/yarn-3.2.4.cjs`, but that file is absent from a clean
  checkout (`.gitignore` un-ignores `.yarn/releases`, yet nothing was committed there).
  `corepack enable` installs a `yarn` shim, but it then errors `yarn-path ... doesn't exist`.
  Workaround for a one-off run: `corepack enable` then
  `cp "$(corepack-cache)/yarn/3.2.4/yarn.js" .yarn/releases/yarn-3.2.4.cjs`
  (corepack cache lives under `~/.cache/node/corepack/v1/`). Do not commit that binary.
- No `yarn.lock` is committed — only npm's `package-lock.json`. So `yarn install --immutable`
  always fails `YN0028` (would create the lockfile) from a clean checkout. A plain
  `yarn install` generates one but floats transitive deps to latest-compatible (see next).
- Dependency graph has drifted past Docusaurus 2.4.3 and does NOT build cleanly in a
  clean room, regardless of npm vs yarn:
  - webpack floats to `^5.73` → 5.114.2, which moved `ContextReplacementPlugin` to
    `lib/context/`; Docusaurus 2.4.3 does `require("webpack/lib/ContextReplacementPlugin")`
    → `Cannot find module`. (symptom → cause)
  - committed `package-lock.json` pins webpack 5.106.1 → `webpackbar@5.0.2` passes
    `name/color/reporters/reporter` to webpack's now-strict `ProgressPlugin` schema →
    `ValidationError: ... unknown property 'name'`.
  - pinning webpack `5.88.2` clears both webpack errors but a newer `@swc/core` then
    rejects `->` inside JSX text in committed MDX (e.g. `docs/building-apps-concepts/pwa-apps.md`
    `<i>Embed Settings -> PWA </i>`) as a hard syntax error → client bundle fails.
    A reproducible build needs the exact dep versions Docusaurus 2.4.3 shipped against
    (a proper committed lockfile), not floated ranges.
- Dependency build scripts fail in the sandbox: the `node@npm:21.7.3` dependency's
  preinstall aborts (`MODULE_NOT_FOUND .../node/bin/node`) and kills `yarn install`
  mid-link, leaving a PARTIALLY extracted `node_modules` (e.g. `webpack/lib` missing files)
  that then throws confusing module-not-found errors. Install with build scripts off:
  `YARN_ENABLE_SCRIPTS=false yarn install`, or `npm ci --ignore-scripts`.
- ROOT CAUSE of the `node@npm:21.7.3` failure: `package.json` once carried a bogus
  `"node": "^21.1.0"` *dependency* (a node-binary installer, distinct from the legit
  `engines.node` constraint). It cannot build under Yarn 3 — its preinstall
  `node installArchSpecificPackage` resolves `node` to the package's own not-yet-existing
  `bin/node` (bin shadowing) → chicken-and-egg crash. It is useless for a Docusaurus docs
  site and nothing imports it. Fix = delete that one dependency line, then `yarn install`
  to drop it from the lockfile. The last known-good `yarn.lock` had no `node@npm` entry.
- Recover the deleted `.yarn/releases/yarn-3.2.4.cjs` + `yarn.lock` straight from git
  (commit `358ad523` removed both): `git checkout 358ad523^ -- yarn.lock .yarn/releases/yarn-3.2.4.cjs`.
  Starting from that committed lockfile keeps Docusaurus 2.4.3's pinned webpack versions,
  so `yarn build` succeeds — far cleaner than regenerating from scratch (which floats
  webpack and hits the errors above). Both files are meant to be committed (`.gitignore`
  un-ignores `.yarn/releases`).
- Artifacts to NEVER leave in the tree before the harness commits: `yarn.lock`,
  `.yarn/` (releases/cache/install-state), `.docusaurus/`, `build/`. `node_modules/` is
  gitignored; the others are not (or only partially), so clean them up explicitly.
