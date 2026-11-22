export class CategoryModel {
  constructor(db) {
    this.db = db;
  }

  getAll() {
    return this.db.prepare('SELECT id, name, type FROM categories ORDER BY id').all();
  }

  getById(id) {
    return this.db.prepare('SELECT id, name, type FROM categories WHERE id = ?').get(id);
  }

  create({ name, type }) {
    const result = this.db
      .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
      .run(name, type);
    return this.getById(result.lastInsertRowid);
  }
}
