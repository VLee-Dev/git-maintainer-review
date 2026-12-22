async function findUser(query, db) {
  if (typeof query !== "string" || query.trim() === "") {
    throw new Error("Username is required");
  }

  const sql = "SELECT * FROM users WHERE username = ?";
  return db.execute(sql, [query]);
}

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

module.exports = { findUser, normalizeUsername };
