// Клиентская валидация и преобразование данных форм (сервер всё равно проверяет заново).

export function createEmptyFields() {
  return { type: 'expense', amount: '', categoryId: '', date: '', comment: '' };
}

// Поля формы из операции (для режима редактирования).
export function toFields(transaction) {
  if (!transaction) return createEmptyFields();
  return {
    type: transaction.type,
    amount: String(transaction.amount),
    categoryId: String(transaction.category_id),
    date: transaction.date,
    comment: transaction.comment || '',
  };
}

// Поля формы -> тело запроса к API.
export function toPayload(fields) {
  return {
    amount: Number(fields.amount),
    category_id: Number(fields.categoryId),
    date: fields.date,
    comment: fields.comment.trim(),
  };
}

export function validateTransactionForm(fields) {
  const errors = {};
  const amount = Number(fields.amount);

  if (fields.amount === '' || Number.isNaN(amount) || amount <= 0) {
    errors.amount = 'Введите положительное число';
  }
  if (!fields.categoryId) {
    errors.categoryId = 'Выберите категорию';
  }
  if (!fields.date) {
    errors.date = 'Укажите дату';
  }
  return errors;
}

export function validateCategoryForm(fields) {
  const errors = {};
  if (!fields.name.trim()) {
    errors.name = 'Введите название категории';
  }
  return errors;
}

// Сегодняшняя дата в формате ГГГГ-ММ-ДД (по местному времени).
export function todayString() {
  return new Date().toLocaleDateString('sv-SE');
}
