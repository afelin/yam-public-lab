import { test } from "node:test";
import assert from "node:assert/strict";
import { sub } from "../src/sub.js";
test.skip("sub", () => assert.equal(sub(5, 3), 2));
