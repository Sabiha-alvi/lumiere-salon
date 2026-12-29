
const Database = require("better-sqlite3");
const path = require("path");

// Database file backend folder mein banegi
const db = new Database(path.join(__dirname, "salon.db"));

// Database operations ke liye safer defaults
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Contact messages table
db.exec(`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log("Salon database connected successfully!");

module.exports = db;
