async function findUser(query, db) {
  const sql = "SELECT * FROM users WHERE username = '" + query + "'";
  return db.execute(sql);
}

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

module.exports = { findUser, normalizeUsername };
