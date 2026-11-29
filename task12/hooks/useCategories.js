'use client';
// CONTROLLER: загрузка и создание категорий.
import { useCallback, useEffect, useState } from 'react';
import * as api from '../lib/client/api.js';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      setCategories(await api.getCategories());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  // Ошибки сервера (например, 400) не глотаем: их покажет форма, вызвавшая метод.
  async function addCategory(data) {
    await api.addCategory({ name: data.name.trim(), type: data.type });
    await reload();
  }

  return { categories, error, addCategory };
}
