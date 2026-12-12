/**
 * After `selm make`, wrap `build/js/app.js` so Wrangler still points at
 * `main = "build/js/app.js"` while hashing CF-Connecting-IP before Selm runs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const appPath = path.join(root, "build/js/app.js");
const innerPath = path.join(root, "build/js/app.inner.js");
const marker = "/* portfolio-entry-wrap */";

const wrapper = `${marker}
import { createHash } from "node:crypto";
import worker, { SelmObject } from "./app.inner.js";

export { SelmObject };

function clientIp(request) {
  const cf = request.headers.get("CF-Connecting-IP");
  if (cf && cf.trim()) {
    return cf.trim();
  }
  const forwarded = request.headers.get("X-Forwarded-For");
  if (forwarded) {
    const first = forwarded.split(",")[0].trim();
    if (first) {
      return first;
    }
  }
  return "unknown";
}

function clientHash(pepper, ip) {
  return createHash("sha256")
    .update(\`\${pepper}:\${ip}\`, "utf8")
    .digest("hex");
}

export default {
  async fetch(request, env, ctx) {
    const pepper =
      (env && env.RATE_LIMIT_PEPPER) ||
      (env && env.SELM_MAILBOX_TOKEN) ||
      "change-me";
    const hash = clientHash(String(pepper), clientIp(request));
    const url = new URL(request.url);
    url.searchParams.set("_ch", hash);
    const proxied = new Request(url.toString(), request);
    return worker.fetch(proxied, env, ctx);
  },
};
`;

if (!fs.existsSync(appPath)) {
  console.error("wrap-entry: missing build/js/app.js — run selm make first");
  process.exit(1);
}

const current = fs.readFileSync(appPath, "utf8");
if (current.startsWith(marker)) {
  console.log("wrap-entry: already wrapped");
  process.exit(0);
}

fs.writeFileSync(innerPath, current);
fs.writeFileSync(appPath, wrapper);
console.log("wrap-entry: wrote build/js/app.js wrapper → app.inner.js");
