# Portfolio + Blog

Single JavaScript [Selm](https://selm.nathanjohnson320.workers.dev/) Cloudflare Worker: `Html.toDocument` SSR for pages, Durable Object SQLite for article comments. Static binaries (images, CSS) come from Wrangler `[assets]`.

## Prerequisites

- Erlang/OTP **29** (for `tools/generate` — BEAM `File` CLI)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) on `PATH`
- Selm CLI on `PATH` with JS Workers + SQLite + `Html.toString` / `toDocument` (emits `SelmObject extends DurableObject`)
- Node.js (smoke harness only)

## Getting started

```bash
(cd tools/generate && selm generate_articles)   # content/articles → src/Generated/*
selm make
selm wrangler check
node smoke.mjs
```

`generate_articles` must run whenever markdown under `content/articles/` or `static/styles.css` changes. It lives under `tools/generate` (Erlang) because the Worker app is `target = "javascript"` and Selm CLI + `File` still need BEAM.

Local preview: `npx wrangler dev` (assets from `./static`). Or use `node smoke.mjs` for SSR without Wrangler.

`wrangler.toml` sets `assets.run_worker_first = ["/articles/*"]` so article GET/POST always hit the Worker. Without that, stale hybrid `public/*.html` assets (from earlier deploys) win GET and return empty `405` on POST.

## Comments

Article pages SSR the comment list from Durable Object SQLite. The form POSTs back to `/articles/<id>` (no client JavaScript). Rate limit: one comment per article per hour per client (`SHA-256(RATE_LIMIT_PEPPER ++ ":" ++ CF-Connecting-IP)` — raw IPs are not stored; `X-Forwarded-For` is ignored). POSTs must send a same-site `Origin` or `Referer`. Privacy notice: `/privacy` (linked from the comment form and footer).

**Required before production:** set real `RATE_LIMIT_PEPPER` and `SELM_MAILBOX_TOKEN` via Wrangler secrets (not the `change-me` placeholders in `wrangler.toml`). Comment POSTs are rejected while those values are missing or still `change-me`.

## Deploy

```bash
(cd tools/generate && selm generate_articles)
selm make
npx wrangler deploy
```

Commit `build/js/app.js` after `selm make` so Cloudflare Workers Builds can deploy without a Selm toolchain.
