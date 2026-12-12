/** Smoke portfolio Worker: Html SSR pages + comment APIs (mock DO; no assets). */
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
// Prefer unwrapped bundle for Node smoke (`cloudflare:workers` is Wrangler-only).
const inner = path.join(root, "build/js/app.inner.js");
const appPath = fs.existsSync(inner) ? inner : path.join(root, "build/js/app.js");
const appUrl = pathToFileURL(appPath).href;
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

class FakeKv {
  constructor(map) {
    this.map = map;
  }
  get(key) {
    return this.map.has(key) ? this.map.get(key) : undefined;
  }
  put(key, value) {
    if (value === null || value === undefined) {
      this.map.delete(key);
      return;
    }
    this.map.set(key, value);
  }
  delete(key) {
    this.map.delete(key);
  }
  list(prefix) {
    const start = String(prefix || "");
    return [...this.map.keys()]
      .map(String)
      .filter((k) => !start || k.startsWith(start))
      .sort();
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

await check("/", 200, "Nathan Johnson");
await check("/about", 200, "I'm Nathan Johnson");
await check("/articles", 200, "Writing on software");
await check("/feed.xml", 200, "<rss version=\"2.0\">");
await check(
  "/articles/2020-10-01-building-a-terminal-internet-radio-player",
  200,
  'data-article-id="2020-10-01-building-a-terminal-internet-radio-player"',
);
await check("/missing", 404, "not found");

const article = "2020-10-01-building-a-terminal-internet-radio-player";
const api = `/api/comments/${article}`;

await check(api, 200, "");
await check(api, 201, "created:1", {
  method: "POST",
  body: "Ada\nGreat write-up on terminal radio.",
});
await check(api, 429, "one comment per article per hour", {
  method: "POST",
  body: "Ada\nTrying again too soon.",
});
await check(
  api,
  201,
  "created:2",
  {
    method: "POST",
    body: "Grace\nDifferent client can still post.",
  },
  { "CF-Connecting-IP": "198.51.100.20" },
);
await check(api, 400, "author and body required", {
  method: "POST",
  body: "OnlyAuthor",
});
await check(api, 200, "Ada");
await check(api, 200, "Grace");

console.log("smoke passed");
