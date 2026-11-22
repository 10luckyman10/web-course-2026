import * as api from './api.js';

export function validateTransaction(data) {
  const errors = {};
  const amount = Number(data.amount);

  if (data.amount === '' || Number.isNaN(amount) || amount <= 0) {
    errors.amount = 'Введите положительное число';
  }
  if (!data.categoryId) {
    errors.categoryId = 'Выберите категорию';
  }
  if (!data.date) {
    errors.date = 'Укажите дату';
  }
  return errors;
}

export function validateCategory(data) {
  const errors = {};
  if (!data.name.trim()) {
    errors.name = 'Введите название категории';
  }
  return errors;
}

export class Model {
  constructor() {
    this.transactions = [];
    this.categories = [];
    this.filter = { type: 'all', categoryId: '', from: '', to: '' };
  }

  async loadCategories() {
    this.categories = await api.getCategories();
  }

  async loadTransactions() {
    this.transactions = await api.getTransactions(this.filter);
  }

  async addTransaction(data) {
    await api.addTransaction(this.prepare(data));
    await this.loadTransactions();
  }

  async updateTransaction(id, data) {
    await api.updateTransaction(id, this.prepare(data));
    await this.loadTransactions();
  }

  async deleteTransaction(id) {
    await api.deleteTransaction(id);
    await this.loadTransactions();
  }

  async addCategory(data) {
    await api.addCategory({ name: data.name.trim(), type: data.type });
    await this.loadCategories();
  }

  prepare(data) {
    return {
      amount: Number(data.amount),
      category_id: Number(data.categoryId),
      date: data.date,
      comment: data.comment,
    };
  }

  getTransaction(id) {
    return this.transactions.find((t) => String(t.id) === String(id));
  }

  getCategoryName(id) {
    const category = this.categories.find((c) => String(c.id) === String(id));
    return category ? category.name : '—';
  }

  getCategoriesByType(type) {
    return this.categories.filter((c) => c.type === type);
  }

  setFilter(filter) {
    this.filter = { ...this.filter, ...filter };
  }

  getSummary() {
    let income = 0;
    let expense = 0;

    for (const t of this.transactions) {
      if (t.type === 'income') income += Number(t.amount);
      else expense += Number(t.amount);
    }
    return { income, expense, balance: income - expense };
  }
}
