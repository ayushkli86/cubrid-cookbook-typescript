import assert from "node:assert/strict";
import test from "node:test";
import { isSupportedServerVersion } from "./server-version.mjs";

test("accepts numeric builds in the CUBRID 11.4 series", () => {
  for (const version of ["11.4.0", "11.4.7.1995", "11.4.12.3.45"]) {
    assert.equal(isSupportedServerVersion(version), true, version);
  }
});

test("rejects adjacent version series such as 11.40", () => {
  for (const version of ["11.40", "11.40.0", "11.40.7.1995", "11.5.0", "12.4.0"]) {
    assert.equal(isSupportedServerVersion(version), false, version);
  }
});

test("rejects missing, non-string, and malformed server versions", () => {
  for (const version of [undefined, null, "", 11.4, {}, "11.4", "11.4beta", "v11.4.7", " 11.4.7", "11.4.7 "]) {
    assert.equal(isSupportedServerVersion(version), false, String(version));
  }
});
