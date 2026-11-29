'use client';
import { useEffect, useState } from 'react';
import { toFields, toPayload, validateTransactionForm, todayString } from '../lib/client/forms.js';

/**
 * Форма операции: работает и для добавления, и для редактирования.
 * @param {{
 *   categories: Array<{ id: number, name: string, type: string }>,
 *   initial?: object | null,            // операция для редактирования (или null для новой)
 *   submitLabel: string,                // текст кнопки
 *   onSubmit: (payload: object) => Promise<void>  // может бросить ошибку — форма её покажет
 * }} props
 */
export default function TransactionForm({ categories, initial = null, submitLabel, onSubmit }) {
  const [fields, setFields] = useState(() => toFields(initial));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  // Для новой операции подставляем сегодняшнюю дату (после загрузки, чтобы не ломать гидратацию).
  useEffect(() => {
    if (!initial) {
      setFields((prev) => (prev.date ? prev : { ...prev, date: todayString() }));
    }
  }, [initial]);

  function change(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  // При смене типа сбрасываем категорию: у дохода и расхода свои категории.
  function changeType(type) {
    setFields((prev) => ({ ...prev, type, categoryId: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateTransactionForm(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    setServerError('');
    try {
      await onSubmit(toPayload(fields));
    } catch (e) {
      setServerError(e.message);
      setSaving(false);
    }
  }

  const visibleCategories = categories.filter((c) => c.type === fields.type);

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      {serverError && <p className="message">{serverError}</p>}

      <div className="field">
        <label>Тип</label>
        <div className="radios">
          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={fields.type === 'expense'}
              onChange={() => changeType('expense')}
            />{' '}
            Расход
          </label>
          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={fields.type === 'income'}
              onChange={() => changeType('income')}
            />{' '}
            Доход
          </label>
        </div>
      </div>

      <div className="field">
        <label htmlFor="amount">Сумма</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          className={errors.amount ? 'invalid' : ''}
          value={fields.amount}
          onChange={(e) => change('amount', e.target.value)}
        />
        <span className="error">{errors.amount}</span>
      </div>

      <div className="field">
        <label htmlFor="categoryId">Категория</label>
        <select
          id="categoryId"
          className={errors.categoryId ? 'invalid' : ''}
          value={fields.categoryId}
          onChange={(e) => change('categoryId', e.target.value)}
        >
          <option value="">Выберите...</option>
          {visibleCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <span className="error">{errors.categoryId}</span>
      </div>

      <div className="field">
        <label htmlFor="date">Дата</label>
        <input
          id="date"
          type="date"
          className={errors.date ? 'invalid' : ''}
          value={fields.date}
          onChange={(e) => change('date', e.target.value)}
        />
        <span className="error">{errors.date}</span>
      </div>

      <div className="field">
        <label htmlFor="comment">Комментарий</label>
        <input
          id="comment"
          type="text"
          value={fields.comment}
          onChange={(e) => change('comment', e.target.value)}
        />
      </div>

      <button type="submit" disabled={saving}>
        {submitLabel}
      </button>
    </form>
  );
}
