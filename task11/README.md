# Zen-Money — full-stack (лабораторная №10–11)

Приложение учёта финансов: свой сервер на **Node.js + Express + SQLite** и фронтенд на чистом JS (ES-модули).
Архитектура везде **MVC**, глобальных переменных нет.

- `server/` — backend (Model — SQL-модели, Controller — валидация и ответы, View — JSON-ответы).
- `client/` — frontend (Model — `model.js`, View — `ui.js`, Controller — `main.js`, слой запросов — `api.js`).

## Как запустить

Нужен Node.js. Сначала сервер, потом клиент.

**1. Сервер** (терминал №1):
```
cd server
npm install express better-sqlite3 cors   # первый раз; потом достаточно npm install
npm start
```
Должно появиться `Сервер запущен: http://localhost:3001`.
Файл базы `server/database.sqlite` создаётся автоматически при первом запуске
(таблицы и стартовые категории «Еда», «Транспорт», «Зарплата»). В git он не коммитится.

**2. Клиент:** откройте `client/index.html` через Live Server в VS Code
(правая кнопка → *Open with Live Server*) или выполните `npx serve client`.

Подробности по API и проверка роутов — в [server/README.md](server/README.md).
