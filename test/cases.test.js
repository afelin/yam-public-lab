import { test } from "node:test";
import assert from "node:assert/strict";
import { add } from "../src/add.js";
import { cases } from "../src/cases.js";
for (const [a, b, sum] of cases) test(`add ${a} + ${b}`, () => assert.equal(add(a, b), sum));
