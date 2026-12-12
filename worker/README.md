# Portfolio Worker

Hybrid Cloudflare entry for the portfolio:

- **`[assets]`** → `../public` from `selm export`
- **`main`** → `build/js/app.js` (`Server.Program` + Durable Object SQLite comments API)
- Rate limit identity hashed in `Main.selm` via `Hash` + `Server.requestHeader`

## Build and smoke

```sh
# from repo root (Selm CLI on PATH)
cd worker
selm make
selm wrangler check
node smoke.mjs
```

## Deploy

Prefer `selm deploy` from the repo root (uses root `wrangler.toml`). Or:

```sh
(cd .. && selm generate_articles && selm export --out public)
selm make
(cd .. && npx wrangler deploy)
```

Commit `build/js/app.js` after `selm make` so Cloudflare Workers Builds can deploy without a Selm toolchain.
