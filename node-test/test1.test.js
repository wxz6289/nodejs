import test from "node:test";
import assert from "node:assert";

test("simple", () => {
  assert.equal(1, "1");
});

test("strict equal", () => {
  assert.strictEqual("1", "1");
});
