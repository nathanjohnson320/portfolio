/**
 * After `selm make`, rewrite `build/js/app.js` so `SelmObject` extends
 * Cloudflare's `DurableObject` (required for stub `selmMailbox` RPC on
 * recent Wrangler / workerd). Selm's emitter does not add the base class yet.
 *
 * Prefer in-place `extends` over composition so `ctx.storage.sql` stays on
 * the same instance workerd constructs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const appPath = path.join(root, "build/js/app.js");
const innerPath = path.join(root, "build/js/app.inner.js");
const marker = "/* portfolio-do-wrap */";

if (!fs.existsSync(appPath)) {
  console.error("wrap-entry: missing build/js/app.js — run selm make first");
  process.exit(1);
}

const current = fs.readFileSync(appPath, "utf8");
if (current.startsWith(marker)) {
  console.log("wrap-entry: already wrapped");
  process.exit(0);
}

const classNeedle = "export class SelmObject {";
const classIdx = current.lastIndexOf(classNeedle);
if (classIdx < 0) {
  console.error("wrap-entry: export class SelmObject not found");
  process.exit(1);
}

const ctorNeedle = "constructor(ctx, env) {\n    this.ctx = ctx;\n    this.env = env;\n  }";
const ctorIdx = current.indexOf(ctorNeedle, classIdx);
if (ctorIdx < 0) {
  console.error("wrap-entry: SelmObject constructor pattern not found");
  process.exit(1);
}

let next = current;
next =
  next.slice(0, classIdx) +
  "export class SelmObject extends DurableObject {" +
  next.slice(classIdx + classNeedle.length);
// ctor offset shifts by " extends DurableObject".length
const shift = " extends DurableObject".length;
const ctorAt = ctorIdx + shift;
next =
  next.slice(0, ctorAt) +
  "constructor(ctx, env) {\n    super(ctx, env);\n    this.ctx = ctx;\n    this.env = env;\n  }" +
  next.slice(ctorAt + ctorNeedle.length);

const wrapped = `${marker}
import { DurableObject } from "cloudflare:workers";
${next}
`;

fs.writeFileSync(innerPath, current);
fs.writeFileSync(appPath, wrapped);
console.log("wrap-entry: SelmObject extends DurableObject → app.js (+ app.inner.js backup)");
