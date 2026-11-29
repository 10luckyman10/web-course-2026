// Пользовательские настройки (тема, последний фильтр) в localStorage.
// Сами операции здесь не хранятся — они живут на сервере в SQLite.
export function loadSetting(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

export function saveSetting(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Не удалось сохранить настройки', error);
  }
}
