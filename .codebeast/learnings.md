# Repo learnings

## Gotchas
- `yarn build` is the acceptance gate for doc edits; broken links / MDX errors are `warn` only (never throw), so grep the build log for the edited page's path instead of trusting the exit code alone.
- `yarn start` runs a full `docusaurus build` first — slow, not a hot-reload dev server. Use `yarn build` to validate content.
- Install with Yarn 3 from repo root (`yarn`); npm / `package-lock.json` is a decoy (pinned via `.yarnrc.yml` → `.yarn/releases/`).
- If `yarn build` dies with `yarn-path ... location doesn't exist (.yarn/releases/yarn-3.2.4.cjs)`: corepack ships that version — restore the binary with `mkdir -p .yarn/releases && cp /root/.cache/node/corepack/v1/yarn/3.2.4/yarn.js .yarn/releases/yarn-3.2.4.cjs` (`.gitignore` un-ignores `.yarn/releases`, so it belongs tracked).
- No `yarn.lock` is committed, so Yarn 3 then errors "package doesn't seem to be present in your lockfile" — run `yarn install` once (needs network) to generate it before `yarn build`.
- `.wip`-suffixed files (`.md.wip`, `.mdx.wip`) are excluded from builds and won't render.
- Voice-agent API docs live in `docs-agents/` (served at `/agents`), not `docs/`; use `sidebarsAgents.js` for that set.
- Dev server defaults to port 3000; avoid reserved ports 8080/7233/9091/9092.
