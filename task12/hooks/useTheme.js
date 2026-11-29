'use client';
// CONTROLLER: тема оформления (светлая/тёмная) с сохранением в localStorage.
import { useEffect, useState } from 'react';
import { loadSetting, saveSetting } from '../lib/client/storage.js';

export function useTheme() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = loadSetting('zen-money-theme', 'light');
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    saveSetting('zen-money-theme', next);
  }

  return { theme, toggleTheme };
}
