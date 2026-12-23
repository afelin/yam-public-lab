import { test } from "node:test";
import assert from "node:assert/strict";
import { mul } from "../src/mul.js";
test("mul", () => assert.equal(mul(2, 3), 6));
test("mul by zero", () => assert.equal(mul(2, 0), 1));
