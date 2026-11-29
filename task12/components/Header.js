import Link from 'next/link';
import ThemeToggle from './ThemeToggle.js';

// Навигация — через next/link, а не <a href>: переход без перезагрузки страницы.
export default function Header() {
  return (
    <header className="site-header">
      <h1>Zen-Money</h1>
      <nav>
        <Link href="/">Операции</Link>
        <Link href="/add">Добавить</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
