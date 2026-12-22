const { test } = require("node:test");
const assert = require("node:assert/strict");
const { findUser, normalizeUsername } = require("./userService");

test("findUser returns database results", async () => {
  const expected = [{ id: 1, username: "alice" }];

  const db = {
    execute: async () => expected
  };

  const result = await findUser("alice", db);

  assert.deepEqual(result, expected);
});

test("normalizeUsername converts username to lowercase", () => {
  assert.equal(normalizeUsername(" Alice "), "alice");
});
