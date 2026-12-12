/* portfolio-entry-wrap */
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
    .update(`${pepper}:${ip}`, "utf8")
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
