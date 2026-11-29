// Помощники для ответов route handlers. Ошибки всегда в формате { "error": "..." }.
export function jsonError(status, message) {
  return Response.json({ error: message }, { status });
}

export function serverError(error) {
  console.error(error);
  return jsonError(500, 'Внутренняя ошибка сервера');
}

// Читает JSON из тела запроса. Если тело пустое или битое — возвращает null.
export async function readJsonBody(request) {
  try {
    const body = await request.json();
    return body !== null && typeof body === 'object' ? body : null;
  } catch (error) {
    return null;
  }
}

// Приводим тело запроса к виду, который сохраняем в БД.
export function toRecord(body) {
  return {
    amount: Number(body.amount),
    category_id: Number(body.category_id),
    date: body.date,
    comment: body.comment ?? '',
  };
}
