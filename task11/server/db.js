import Database from 'better-sqlite3';
import { initSchema } from './schema.js';

export function openDatabase(filename) {
  const db = new Database(filename);
  db.pragma('foreign_keys = ON');
  initSchema(db);
  return db;
}
