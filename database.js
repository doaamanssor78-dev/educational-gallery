const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("gallery.db", (err) => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("Database connected");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS tools (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  image TEXT
)
`);

module.exports = db;