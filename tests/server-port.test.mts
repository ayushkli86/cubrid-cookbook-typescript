import assert from "node:assert/strict";
import test from "node:test";
import { parseListenPort } from "../src/server-port.mjs";

test("uses the default HTTP port when PORT is not set", () => {
  assert.equal(parseListenPort(undefined), 3000);
});

test("accepts decimal TCP ports at both valid boundaries", () => {
  for (const [value, expected] of [["1", 1], ["3000", 3000], ["65535", 65535]] as const) {
    assert.equal(parseListenPort(value), expected, value);
  }
});

test("rejects empty, non-decimal, fractional, zero and out-of-range ports", () => {
  for (const value of ["", " ", "abc", "3000.5", "1e3", "+3000", "-1", "0", "65536", "99999999999999999999"]) {
    assert.throws(() => parseListenPort(value), /PORT must be a decimal integer between 1 and 65535/, value);
  }
});