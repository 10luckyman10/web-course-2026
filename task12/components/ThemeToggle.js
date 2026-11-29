'use client';
import { useTheme } from '../hooks/useTheme.js';

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button type="button" onClick={toggleTheme}>
      Сменить тему
    </button>
  );
}
