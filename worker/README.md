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

Prefer `selm deploy` from the repo root. Or:

```sh
(cd .. && selm generate_articles && selm export --out public)
selm make && node wrap-entry.mjs && npx wrangler deploy
```
