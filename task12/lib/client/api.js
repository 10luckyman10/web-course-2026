// Слой запросов к API. Адреса относительные (/api/...): фронтенд и бэкенд — одно приложение.

async function request(path, method = 'GET', data = null) {
  const options = { method, cache: 'no-store' };

  if (data !== null) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(data);
  }

  let response;
  try {
    response = await fetch(`/api${path}`, options);
  } catch (error) {
    throw new Error('Нет связи с сервером. Проверьте подключение.');
  }

  const body = await readJson(response);
  if (!response.ok) {
    // Показываем текст ошибки, который прислал сервер ({ "error": "..." }).
    throw new Error(body.error || `Ошибка сервера: ${response.status}`);
  }
  return body;
}

async function readJson(response) {
  try {
    return await response.json();
  } catch (error) {
    return {};
  }
}

// Фильтры превращаются в параметры запроса: /api/transactions?type=expense&from=...
export function getTransactions(filter = {}) {
  const params = new URLSearchParams();
  if (filter.type && filter.type !== 'all') params.set('type', filter.type);
  if (filter.categoryId) params.set('category_id', filter.categoryId);
  if (filter.from) params.set('from', filter.from);
  if (filter.to) params.set('to', filter.to);

  const query = params.toString();
  return request('/transactions' + (query ? `?${query}` : ''));
}

export function getTransaction(id) {
  return request(`/transactions/${id}`);
}

export function addTransaction(transaction) {
  return request('/transactions', 'POST', transaction);
}

export function updateTransaction(id, transaction) {
  return request(`/transactions/${id}`, 'PUT', transaction);
}

export function deleteTransaction(id) {
  return request(`/transactions/${id}`, 'DELETE');
}

export function getCategories() {
  return request('/categories');
}

export function addCategory(category) {
  return request('/categories', 'POST', category);
}
