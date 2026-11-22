export class TransactionModel {
  constructor(db) {
    this.db = db;
  }

  baseSelect() {
    return `
      SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.type AS type
      FROM transactions t
      JOIN categories c ON c.id = t.category_id`;
  }

  getAll({ categoryId, type, from, to } = {}) {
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
    const sql = `${this.baseSelect()} ${where} ORDER BY t.date DESC, t.id DESC`;
    return this.db.prepare(sql).all(...params);
  }

  getById(id) {
    return this.db.prepare(`${this.baseSelect()} WHERE t.id = ?`).get(id);
  }

  create({ amount, category_id, date, comment }) {
    const result = this.db
      .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(amount, category_id, date, comment);
    return this.getById(result.lastInsertRowid);
  }

  update(id, { amount, category_id, date, comment }) {
    this.db
      .prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
      .run(amount, category_id, date, comment, id);
    return this.getById(id);
  }

  delete(id) {
    const result = this.db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    return result.changes > 0;
  }
}
