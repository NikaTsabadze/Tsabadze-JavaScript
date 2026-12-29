import test from "node:test";
import assert from "node:assert/strict";
import { checkNumber, checkName, filterArray } from "../src/algorithms.js";

test("Should return Hello when number is greater than 7", () => {
  assert.equal(checkNumber(8), "Hello");
});
