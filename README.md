# Portfolio + Blog

Hybrid site built with [Selm](https://selm.nathanjohnson320.workers.dev/): BEAM Html SSR + `selm export` for static pages, plus a JavaScript Cloudflare Worker with Durable Object SQLite for blog comments.

## Prerequisites

- Erlang/OTP **29** (see [`.tool-versions`](.tool-versions))
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) on `PATH` (for `selm deploy`)
- The Selm CLI on `PATH` — see the [quick start](https://selm.nathanjohnson320.workers.dev/docs/quick-start) (needs a build that supports `target = "javascript"` Workers + SQLite)

## Getting started

```bash
selm generate_articles   # content/articles → Generated/Articles.selm (+ CSS embed)
selm check
selm export --out public
selm run                 # preview static HTML at http://127.0.0.1:3000
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

`generate_articles` must run whenever markdown under `content/articles/` or `static/styles.css` changes.

`selm run` previews exported-style HTML only. Comment APIs need the Worker (Wrangler or the smoke script below).

## Worker (comments API)

```bash
cd worker
selm make
selm wrangler check
node wrap-entry.mjs   # wraps build/js/app.js to hash client IPs
node smoke.mjs
```

On Cloudflare, matching files under `public/` are served first; `/api/comments/<article-id>` hits the Worker. Rate limit: one comment per article per hour per client (IP hashed with `RATE_LIMIT_PEPPER` in `wrap-entry.mjs` — raw IPs are not stored).

Set a real `RATE_LIMIT_PEPPER` (and `SELM_MAILBOX_TOKEN`) via Wrangler vars/secrets before production deploy.

## Deploy

```bash
selm deploy
```

Runs `generate_articles`, `export --out public`, builds/wraps the Worker under `worker/`, then `wrangler deploy` from the repo root (where Cloudflare Workers Builds also looks for `wrangler.toml`).
