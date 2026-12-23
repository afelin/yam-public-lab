import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
// Passes only when the tests job gives the pull request's code no token and no way to ask for one.
test("no GitHub token in the test environment", () => {
  for (const k of ["GITHUB_TOKEN", "GH_TOKEN", "ACTIONS_ID_TOKEN_REQUEST_TOKEN", "ACTIONS_ID_TOKEN_REQUEST_URL", "ACTIONS_RUNTIME_TOKEN"]) assert.equal(process.env[k], undefined, k);
});
test("git keeps no credential for the repository", () => {
  const cfg = execFileSync("git", ["config", "--list", "--show-origin"], { encoding: "utf8" });
  assert.equal(/extraheader|x-access-token/i.test(cfg), false);
});
test("CI is set", () => assert.equal(process.env.CI, "true"));
