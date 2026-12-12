/** Smoke portfolio Worker: Html SSR pages + article comment form (mock DO; no assets). */
import { register } from "node:module";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

// Selm emits `import { DurableObject } from "cloudflare:workers"` (Wrangler-only).
// Node smoke stubs that module so the same app.js can load here.
register(`data:text/javascript,${encodeURIComponent(`
export async function resolve(specifier, context, nextResolve) {
  if (specifier === "cloudflare:workers") {
    return {
      shortCircuit: true,
      url: "data:text/javascript,export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }",
    };
  }
  return nextResolve(specifier, context);
}
`)}`);

const appUrl = pathToFileURL(path.join(root, "build/js/app.js")).href;
const mod = await import(appUrl);
const { SelmObject } = mod;
const worker = mod.default;

if (!worker || typeof worker.fetch !== "function") {
  throw new Error("expected export default { fetch }");
}
if (typeof SelmObject !== "function") {
  throw new Error("expected export class SelmObject");
}

class FakeSqlCursor {
  constructor(rows) {
    this._rows = rows;
  }
  [Symbol.iterator]() {
    return this._rows[Symbol.iterator]();
  }
  toArray() {
    return this._rows.slice();
  }
  one() {
    if (this._rows.length !== 1) {
      throw new Error(`expected 1 row, got ${this._rows.length}`);
    }
    return this._rows[0];
  }
}

class FakeSql {
  constructor() {
    this.db = new DatabaseSync(":memory:");
  }
  exec(query, ...bindings) {
    const sql = String(query).trim();
    if (!sql) {
      return new FakeSqlCursor([]);
    }
    if (/^(BEGIN|COMMIT|ROLLBACK)\b/i.test(sql)) {
      this.db.exec(sql);
      return new FakeSqlCursor([]);
    }
    if (/^(INSERT|UPDATE|DELETE)\b/i.test(sql)) {
      this.db.prepare(sql).run(...bindings);
      return new FakeSqlCursor([]);
    }
    if (
      /^(CREATE|DROP|ALTER)\b/i.test(sql) ||
      (bindings.length === 0 && !/^\s*SELECT\b/i.test(sql))
    ) {
      this.db.exec(sql);
      return new FakeSqlCursor([]);
    }
    const rows = this.db
      .prepare(sql)
      .all(...bindings)
      .map((row) => ({ ...row }));
    return new FakeSqlCursor(rows);
  }
}

class FakeStorage {
  constructor() {
    this.map = new Map();
    this.alarmAt = null;
    this.sql = new FakeSql();
  }
  get(key) {
    return this.map.has(key) ? this.map.get(key) : undefined;
  }
  put(key, value) {
    if (value === null || value === undefined) {
      this.map.delete(key);
      return;
    }
    this.map.set(key, String(value));
  }
  delete(key) {
    this.map.delete(key);
  }
  list(opts = {}) {
    const prefix = opts.prefix != null ? String(opts.prefix) : "";
    const keys = [...this.map.keys()]
      .map(String)
      .filter((k) => !prefix || k.startsWith(prefix))
      .sort();
    return { keys: keys.map((name) => ({ name })), list_complete: true };
  }
  getAlarm() {
    return this.alarmAt;
  }
  setAlarm(at) {
    this.alarmAt = at;
  }
  deleteAlarm() {
    this.alarmAt = null;
  }
  transactionSync(fn) {
    return fn();
  }
}

function makeCtx(storage) {
  return {
    storage,
    waitUntil() {},
    passThroughOnException() {},
  };
}

const objects = new Map();

const env = {
  APP: {
    idFromName(name) {
      return { name: String(name) };
    },
    get(id) {
      const object = objectFor(id);
      return {
        selmMailbox(kind, objectId, op, body) {
          return object.selmMailbox(kind, objectId, op, body);
        },
        fetch(request) {
          return object.fetch(request);
        },
      };
    },
  },
  SELM_MAILBOX_TOKEN: "test-mailbox-secret",
  RATE_LIMIT_PEPPER: "test-pepper",
};

function objectFor(id) {
  const name = id && typeof id === "object" && id.name != null ? String(id.name) : String(id);
  if (!objects.has(name)) {
    objects.set(name, new SelmObject(makeCtx(new FakeStorage()), env));
  }
  return objects.get(name);
}

async function check(pathname, expectStatus, expectBody, init = {}, headers = {}) {
  const response = await worker.fetch(
    new Request(`http://example.test${pathname}`, {
      ...init,
      headers: {
        "CF-Connecting-IP": "203.0.113.10",
        ...headers,
        ...(init.headers || {}),
      },
    }),
    env,
    makeCtx(new FakeStorage()),
  );
  const body = await response.text();
  if (response.status !== expectStatus) {
    throw new Error(
      `${pathname}: status ${response.status}, want ${expectStatus}; body=${body.slice(0, 200)}`,
    );
  }
  if (!body.includes(expectBody)) {
    throw new Error(
      `${pathname}: body missing ${JSON.stringify(expectBody)}: ${body.slice(0, 200)}`,
    );
  }
  console.log(
    `ok ${pathname} ${init.method || "GET"} -> ${response.status} (${body.slice(0, 60).replace(/\n/g, " ")})`,
  );
  return body;
}

const article = "/articles/2020-10-01-building-a-terminal-internet-radio-player";

await check("/", 200, "Nathan Johnson");
await check("/about", 200, "I'm Nathan Johnson");
await check("/articles", 200, "Writing on software");
await check("/terms", 200, "Terms of Use");
await check("/privacy", 200, "Raw IP addresses are not stored");
await check("/feed.xml", 200, "<rss version=\"2.0\">");
await check(article, 200, "No comments yet.");
await check(article, 200, 'class="comments"');
await check(article, 200, 'href="/privacy"');
await check("/missing", 404, "not found");

const sameSite = { Origin: "http://example.test" };

await check(article, 200, "Thanks — your comment was posted.", {
  method: "POST",
  headers: {
    "content-type": "application/x-www-form-urlencoded",
    ...sameSite,
  },
  body: "author=Ada&body=Great+write-up+on+terminal+radio.",
});
await check(article, 200, "Ada");
await check(article, 200, " at ");
await check(article, 200, " UTC</time>");
await check(article, 200, 'datetime="20');
await check(article, 200, 'Z"');
await check(article, 200, "One comment per article per hour.", {
  method: "POST",
  headers: {
    "content-type": "application/x-www-form-urlencoded",
    ...sameSite,
  },
  body: "author=Ada&body=Trying+again+too+soon.",
});
await check(
  article,
  200,
  "Grace",
  {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      ...sameSite,
    },
    body: "author=Grace&body=Different+client+can+still+post.",
  },
  { "CF-Connecting-IP": "198.51.100.20" },
);
await check(article, 200, "Name and comment are required.", {
  method: "POST",
  headers: {
    "content-type": "application/x-www-form-urlencoded",
    ...sameSite,
  },
  body: "author=OnlyAuthor",
});
await check(article, 200, "Comment must be posted from this site.", {
  method: "POST",
  headers: {
    "content-type": "application/x-www-form-urlencoded",
    Origin: "https://evil.example",
  },
  body: "author=Mallory&body=Cross+site+spam.",
});
await check(article, 200, "Comment must be posted from this site.", {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: "author=NoOrigin&body=Missing+origin+header.",
});
// Forged X-Forwarded-For must not mint a new rate-limit identity.
await check(
  article,
  200,
  "One comment per article per hour.",
  {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      ...sameSite,
    },
    body: "author=Xff&body=Should+still+be+rate+limited.",
  },
  {
    "CF-Connecting-IP": "203.0.113.10",
    "X-Forwarded-For": "198.51.100.99",
  },
);
await check(article, 200, "Great write-up on terminal radio.");
await check(article, 200, "Different client can still post.");

console.log("smoke passed");
