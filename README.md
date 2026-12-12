# Portfolio + Blog

Single JavaScript [Selm](https://selm.nathanjohnson320.workers.dev/) Cloudflare Worker: `Html.toDocument` SSR for pages, Durable Object SQLite for `/api/comments`. Static binaries (images, CSS, `comments.js`) come from Wrangler `[assets]`.

## Prerequisites

- Erlang/OTP **29** (for `tools/generate` — BEAM `File` CLI)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) on `PATH`
- Selm CLI on `PATH` with JS Workers + SQLite + `Html.toString` / `toDocument`
- Node.js (smoke harness only)

## Getting started

```bash
(cd tools/generate && selm generate_articles)   # content/articles → src/Generated/*
selm make && node wrap-entry.mjs                 # DurableObject base class for RPC
selm wrangler check
node smoke.mjs
```

`generate_articles` must run whenever markdown under `content/articles/` or `static/styles.css` changes. It lives under `tools/generate` (Erlang) because the Worker app is `target = "javascript"` and Selm CLI + `File` still need BEAM.

Local preview of HTML + APIs: `npx wrangler dev` (assets from `./static`). Or use `node smoke.mjs` for API/SSR without Wrangler.

## Comments

Article pages include a comments section (`static/comments.js`) talking to `GET`/`POST /api/comments/<article-id>`. Rate limit: one comment per article per hour per client (`SHA-256(RATE_LIMIT_PEPPER ++ ":" ++ IP)` — raw IPs are not stored).

Set a real `RATE_LIMIT_PEPPER` (and `SELM_MAILBOX_TOKEN`) via Wrangler vars/secrets before production deploy.

## Deploy

```bash
(cd tools/generate && selm generate_articles)
selm make && node wrap-entry.mjs
npx wrangler deploy
```

Commit `build/js/app.js` + `app.inner.js` after wrap so Cloudflare Workers Builds can deploy without a Selm toolchain. `wrap-entry.mjs` makes `SelmObject` extend Cloudflare's `DurableObject` (needed for `selmMailbox` RPC).
