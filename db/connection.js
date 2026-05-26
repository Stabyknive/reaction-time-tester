const Database = require('better-sqlite3');
const db = new Database('db/reaction.db');

db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE NOT NULL,
    best_time REAL
    )
`).run();

module.exports = db;

