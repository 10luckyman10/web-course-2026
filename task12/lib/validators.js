// Серверная валидация. Каждая функция возвращает текст ошибки или null.
import * as categoryModel from './models/categoryModel.js';

export function isValidType(type) {
  return type === 'income' || type === 'expense';
}

export function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// id из адреса: только целое число, иначе null (будет ответ 404).
export function parseId(value) {
  return /^\d+$/.test(String(value)) ? Number(value) : null;
}

export function validateCategory(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name) return 'Название категории обязательно';
  if (!isValidType(body.type)) return "Тип категории должен быть 'income' или 'expense'";
  return null;
}

export function validateTransaction(body) {
  const amount = Number(body.amount);
  const isEmpty = body.amount === undefined || body.amount === null || body.amount === '';
  if (isEmpty || !Number.isFinite(amount) || amount <= 0) {
    return 'Сумма должна быть числом больше 0';
  }

  const categoryId = Number(body.category_id);
  if (!Number.isInteger(categoryId) || !categoryModel.getById(categoryId)) {
    return 'Категория с таким id не существует';
  }

  if (!isValidDate(body.date)) return 'Дата должна быть в формате ГГГГ-ММ-ДД';

  if (body.comment !== undefined && body.comment !== null && typeof body.comment !== 'string') {
    return 'Комментарий должен быть строкой';
  }
  return null;
}

// Проверка query-параметров фильтра: ?type=&category_id=&from=&to=
export function validateFilters(query) {
  if (query.type !== undefined && !isValidType(query.type)) {
    return "Параметр type должен быть 'income' или 'expense'";
  }
  if (query.from !== undefined && !isValidDate(query.from)) {
    return 'Параметр from должен быть датой в формате ГГГГ-ММ-ДД';
  }
  if (query.to !== undefined && !isValidDate(query.to)) {
    return 'Параметр to должен быть датой в формате ГГГГ-ММ-ДД';
  }
  return null;
}
