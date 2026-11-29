// MODEL: SQL-запросы к таблице categories.
import { getDb } from '../db.js';

export function getAll() {
  return getDb().prepare('SELECT id, name, type FROM categories ORDER BY id').all();
}

export function getById(id) {
  return getDb().prepare('SELECT id, name, type FROM categories WHERE id = ?').get(id);
}

export function create({ name, type }) {
  const result = getDb()
    .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
    .run(name, type);
  return getById(result.lastInsertRowid);
}
