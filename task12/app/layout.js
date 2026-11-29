import './globals.css';
import Header from '../components/Header.js';

export const metadata = {
  title: 'Zen-Money',
  description: 'Учёт личных финансов',
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: тему (data-theme) выставляет клиентский код после загрузки
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
