# Zen-Money — сервер (Express + SQLite)

## Установка и запуск
```
npm install express better-sqlite3 cors   # первый раз
npm install                                # если папка node_modules уже описана в package.json
npm start                                  # node server.js, порт 3001
```
База `database.sqlite` создаётся сама при первом запуске: выполняется `CREATE TABLE IF NOT EXISTS ...`,
а если таблица `categories` пустая, добавляются категории «Еда», «Транспорт», «Зарплата».

## Структура (MVC)
| Папка / файл | Роль |
|---|---|
| `models/` | **Model**: SQL-запросы к таблицам (`CategoryModel`, `TransactionModel`). Фильтры — в `WHERE` |
| `controllers/` | **Controller**: валидация, коды 400/404/500, вызов модели |
| `routes/` | таблица роутов: какой URL какому методу контроллера соответствует |
| JSON-ответы | **View** сервера |
| `validators.js` | серверная валидация |
| `schema.js`, `db.js` | создание таблиц и подключение SQLite |
| `app.js`, `server.js` | сборка приложения и точка входа |

## API
| Метод | Роут | Описание |
|---|---|---|
| GET | `/categories` | все категории |
| POST | `/categories` | создать (`name`, `type`) |
| GET | `/transactions` | операции; фильтры `?category_id=&type=&from=&to=` (SQL `WHERE`) |
| POST | `/transactions` | создать (`amount > 0`, существующий `category_id`, `date`) |
| PUT | `/transactions/:id` | обновить |
| DELETE | `/transactions/:id` | удалить |

Коды ответов: `200`/`201` — успех, `400` — ошибка валидации, `404` — нет такой записи, `500` — внутренняя ошибка.
Ошибки всегда приходят в виде `{ "error": "..." }`.

## Проверка роутов (Thunder Client / Postman / curl)

Тело для POST/PUT `/transactions`:
```json
{ "amount": 500, "category_id": 1, "date": "2026-11-20", "comment": "обед" }
```

Вставьте сюда скриншоты или вывод успешных запросов:

- GET `/transactions`:

  ![GET](screenshots/get.png)

- POST `/transactions`:

  ![POST](screenshots/post.png)

- PUT `/transactions/1`:

  ![PUT](screenshots/put.png)

- DELETE `/transactions/1`:

  ![DELETE](screenshots/delete.png)
