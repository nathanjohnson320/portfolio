# Portfolio Worker

Hybrid Cloudflare entry for the portfolio:

- **`[assets]`** → `../public` from `selm export`
- **`main`** → `build/js/app.js` (`Server.Program` + Durable Object SQLite comments API)
- **`wrap-entry.mjs`** → hashes `CF-Connecting-IP` with `RATE_LIMIT_PEPPER` into `_ch` before Selm runs

## Build and smoke

```sh
# from repo root (Selm CLI on PATH)
cd worker
selm make
selm wrangler check
node wrap-entry.mjs
node smoke.mjs
```

## Deploy

Prefer `selm deploy` from the repo root (uses root `wrangler.toml`). Or:

```sh
(cd .. && selm generate_articles && selm export --out public)
selm make && node wrap-entry.mjs
(cd .. && npx wrangler deploy)
```

Commit `build/js/app.js` and `build/js/app.inner.js` after wrap so Cloudflare Workers Builds can deploy without a Selm toolchain.