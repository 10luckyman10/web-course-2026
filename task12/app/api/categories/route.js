// CONTROLLER: GET и POST /api/categories
import * as categoryModel from '../../../lib/models/categoryModel.js';
import { validateCategory } from '../../../lib/validators.js';
import { jsonError, serverError, readJsonBody } from '../../../lib/http.js';

export const runtime = 'nodejs'; // better-sqlite3 работает только в Node.js
export const dynamic = 'force-dynamic'; // не кэшировать ответ

export async function GET() {
  try {
    return Response.json(categoryModel.getAll());
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request) {
  try {
    const body = await readJsonBody(request);
    if (body === null) return jsonError(400, 'Некорректный JSON в теле запроса');

    const error = validateCategory(body);
    if (error) return jsonError(400, error);

    const created = categoryModel.create({ name: body.name.trim(), type: body.type });
    return Response.json(created, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
