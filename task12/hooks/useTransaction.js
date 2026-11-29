'use client';
// CONTROLLER: загрузка одной операции по id (страницы просмотра и редактирования).
import { useEffect, useState } from 'react';
import * as api from '../lib/client/api.js';

export function useTransaction(id) {
  const [transaction, setTransaction] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await api.getTransaction(id);
        if (!ignore) setTransaction(data);
      } catch (e) {
        if (!ignore) setError(e.message);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  return { transaction, error };
}
