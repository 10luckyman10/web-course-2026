'use client';
// CONTROLLER: состояние фильтра + сохранение/восстановление из localStorage.
import { useEffect, useState } from 'react';
import { loadSetting, saveSetting } from '../lib/client/storage.js';

function createEmptyFilter() {
  return { type: 'all', categoryId: '', from: '', to: '' };
}

export function useFilter() {
  const [filter, setFilter] = useState(createEmptyFilter);
  const [ready, setReady] = useState(false); // true, когда сохранённый фильтр уже восстановлен

  useEffect(() => {
    setFilter({ ...createEmptyFilter(), ...loadSetting('zen-money-filter', {}) });
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveSetting('zen-money-filter', filter);
  }, [filter, ready]);

  function updateFilter(changes) {
    setFilter((prev) => ({ ...prev, ...changes }));
  }

  function resetFilter() {
    setFilter(createEmptyFilter());
  }

  return { filter, ready, updateFilter, resetFilter };
}
