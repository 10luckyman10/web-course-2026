// MODEL: SQL-запросы к таблице transactions. Фильтрация выполняется в SQL (WHERE).
import { getDb } from '../db.js';

// Тип операции и название категории берём из таблицы categories через JOIN.
const BASE_SELECT = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.type AS type, c.name AS category_name
  FROM transactions t
  JOIN categories c ON c.id = t.category_id`;

export function getAll({ categoryId, type, from, to } = {}) {
  const conditions = [];
  const params = [];

  if (categoryId) {
    conditions.push('t.category_id = ?');
    params.push(categoryId);
  }
  if (type) {
    conditions.push('c.type = ?');
    params.push(type);
  }
  if (from) {
    conditions.push('t.date >= ?');
    params.push(from);
  }
  if (to) {
    conditions.push('t.date <= ?');
    params.push(to);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `${BASE_SELECT} ${where} ORDER BY t.date DESC, t.id DESC`;
  return getDb().prepare(sql).all(...params);
}

export function getById(id) {
  return getDb().prepare(`${BASE_SELECT} WHERE t.id = ?`).get(id);
}

export function create({ amount, category_id, date, comment }) {
  const result = getDb()
    .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
    .run(amount, category_id, date, comment);
  return getById(result.lastInsertRowid);
}

export function update(id, { amount, category_id, date, comment }) {
  getDb()
    .prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
    .run(amount, category_id, date, comment, id);
  return getById(id);
}

// Возвращает true, если запись существовала и была удалена.
export function remove(id) {
  const result = getDb().prepare('DELETE FROM transactions WHERE id = ?').run(id);
  return result.changes > 0;
}
