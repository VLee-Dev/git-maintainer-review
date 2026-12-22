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

test("findUser uses parameterized SQL", async () => {
  let receivedSql;
  let receivedParams;

  const db = {
    execute: async (sql, params) => {
      receivedSql = sql;
      receivedParams = params;
      return [];
    }
  };

  const input = "' OR 1=1 --";

  await findUser(input, db);

  assert.equal(
    receivedSql,
    "SELECT * FROM users WHERE username = ?"
  );

  assert.deepEqual(receivedParams, [input]);
});

test("findUser rejects empty username", async () => {
  const db = { execute: async () => [] };

  await assert.rejects(
    findUser("   ", db),
    { message: "Username is required" }
  );
});

test("findUser rejects non-string username", async () => {
  const db = { execute: async () => [] };

  await assert.rejects(
    findUser(null, db),
    { message: "Username is required" }
  );
});

test("normalizeUsername converts username to lowercase", () => {
  assert.equal(normalizeUsername(" Alice "), "alice");
});
