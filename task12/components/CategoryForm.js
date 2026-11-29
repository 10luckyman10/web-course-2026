'use client';
import { useState } from 'react';
import { validateCategoryForm } from '../lib/client/forms.js';

/**
 * Форма «Новая категория».
 * @param {{ onSubmit: (data: { name: string, type: string }) => Promise<void> }} props
 */
export default function CategoryForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateCategoryForm({ name });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setServerError('');
      await onSubmit({ name, type });
      setName('');
    } catch (e) {
      setServerError(e.message);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>Новая категория</h2>
      {serverError && <p className="message">{serverError}</p>}

      <div className="field">
        <label htmlFor="cat-name">Название</label>
        <input
          id="cat-name"
          type="text"
          className={errors.name ? 'invalid' : ''}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <span className="error">{errors.name}</span>
      </div>

      <div className="field">
        <label htmlFor="cat-type">Тип</label>
        <select id="cat-type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </div>

      <button type="submit">Создать категорию</button>
    </form>
  );
}
