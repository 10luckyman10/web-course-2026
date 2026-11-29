'use client';
// CONTROLLER: загрузка списка операций с учётом фильтра (фильтрует сервер) и удаление.
import { useEffect, useState } from 'react';
import * as api from '../lib/client/api.js';

export function useTransactions(filter, enabled) {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [version, setVersion] = useState(0); // увеличиваем, чтобы перезагрузить список

  useEffect(() => {
    if (!enabled) return;
    let ignore = false; // защита от «устаревших» ответов при быстрой смене фильтра

    async function load() {
      setLoading(true);
      try {
        const data = await api.getTransactions(filter);
        if (!ignore) {
          setTransactions(data);
          setError('');
        }
      } catch (e) {
        if (!ignore) setError(e.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [filter, enabled, version]);

  async function remove(id) {
    try {
      await api.deleteTransaction(id);
      setVersion((v) => v + 1);
    } catch (e) {
      setError(e.message);
    }
  }

  return { transactions, error, loading, remove };
}
