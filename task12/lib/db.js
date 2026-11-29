// Единственное место, где открывается соединение с SQLite.
// Все route handlers получают базу через getDb() и не открывают соединение заново.
import path from 'node:path';
import Database from 'better-sqlite3';
import { initSchema } from './schema.js';

function resolveDbPath() {
  // На Vercel файловая система проекта доступна только для чтения, писать можно лишь в /tmp.
  if (process.env.VERCEL) {
    return '/tmp/zen-money.sqlite';
  }
  return path.join(process.cwd(), 'database.sqlite');
}

function openDatabase() {
  const db = new Database(resolveDbPath());
  db.pragma('foreign_keys = ON');
  initSchema(db);
  return db;
}

// Соединение открывается лениво (при первом запросе) и дальше переиспользуется.
const connection = { db: null };

export function getDb() {
  if (connection.db === null) {
    connection.db = openDatabase();
  }
  return connection.db;
}
