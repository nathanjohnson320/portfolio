# Portfolio + Blog

Single JavaScript [Selm](https://selm.nathanjohnson320.workers.dev/) Cloudflare Worker: `Html.toDocument` SSR for pages, Durable Object SQLite for `/api/comments`. Static binaries (images, CSS, `comments.js`) come from Wrangler `[assets]`.

## Prerequisites

- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) on `PATH`
- Selm CLI on `PATH` with JS Workers + SQLite + `Html.toString` / `toDocument`
- Node.js (generate script + smoke)

## Getting started

```bash
node scripts/generate-articles.mjs   # content/articles → src/Generated/*
selm make
selm wrangler check
node smoke.mjs
```

`generate-articles.mjs` must run whenever markdown under `content/articles/` or `static/styles.css` changes.

Local preview of HTML + APIs: `npx wrangler dev` (assets from `./static`). Or use `node smoke.mjs` for API/SSR without Wrangler.

## Comments

Article pages include a comments section (`static/comments.js`) talking to `GET`/`POST /api/comments/<article-id>`. Rate limit: one comment per article per hour per client (`SHA-256(RATE_LIMIT_PEPPER ++ ":" ++ IP)` — raw IPs are not stored).

Set a real `RATE_LIMIT_PEPPER` (and `SELM_MAILBOX_TOKEN`) via Wrangler vars/secrets before production deploy.

## Deploy

```bash
node scripts/generate-articles.mjs
selm make
npx wrangler deploy
```

Commit `build/js/app.js` after `selm make` so Cloudflare Workers Builds can deploy without a Selm toolchain.
