import { test } from "node:test";
import assert from "node:assert/strict";
import isOdd from "is-odd";
test("is-odd from the installed package", () => assert.equal(isOdd(3), true));
