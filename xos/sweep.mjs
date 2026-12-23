// Change exactly one character of the receipt link at every position; record exit codes.
import { readFileSync, writeFileSync } from "node:fs";
import { execFile } from "node:child_process";
import os from "node:os";
const [lyam, jwks, file, out, stepArg] = process.argv.slice(2);
const step = Number(stepArg || 1); // 1 = every position
const link = readFileSync(file, "utf8").trim();
const start = link.indexOf("#dsse=") + 6;
const alt = (c) => (c === "A" ? "B" : "A");
const run = (arg) => new Promise((res) => execFile(process.execPath, [lyam, "gate", "verify", "--jwks", jwks, arg], (e, so, se) => res({ code: e ? e.code : 0, so, se })));
const results = [];
let next = start;
async function worker() {
  for (;;) {
    const i = next; next += step;
    if (i >= link.length) return;
    const bad = link.slice(0, i) + alt(link[i]) + link.slice(i + 1);
    const r = await run(bad);
    results.push({ i, code: r.code, out: (r.so + r.se).trim().split("\n")[0] });
  }
}
await Promise.all(Array.from({ length: os.cpus().length }, worker));
const byCode = {};
for (const r of results) byCode[r.code] = (byCode[r.code] || 0) + 1;
const accepted = results.filter((r) => r.code === 0);
writeFileSync(out, JSON.stringify({ positions: results.length, byCode, accepted }, null, 1));
console.log(JSON.stringify({ platform: process.platform, node: process.version, positions: results.length, byCode, accepted: accepted.length }));
if (results.length === 0 || accepted.length > 0 || Object.keys(byCode).some((c) => c !== "4")) process.exit(1);
