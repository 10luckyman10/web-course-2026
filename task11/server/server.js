import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDatabase } from './db.js';
import { createApp } from './app.js';

function main() {
  const folder = dirname(fileURLToPath(import.meta.url));
  const db = openDatabase(join(folder, 'database.sqlite'));
  const port = 3001;

  createApp(db).listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
  });
}

main();
