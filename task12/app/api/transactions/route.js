// CONTROLLER: GET (с фильтрами из searchParams) и POST /api/transactions
import * as transactionModel from '../../../lib/models/transactionModel.js';
import { validateTransaction, validateFilters } from '../../../lib/validators.js';
import { jsonError, serverError, readJsonBody, toRecord } from '../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Фильтры приходят в адресе: /api/transactions?type=expense&from=2026-10-01
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const error = validateFilters(query);
    if (error) return jsonError(400, error);

    const transactions = transactionModel.getAll({
      categoryId: query.category_id,
      type: query.type,
      from: query.from,
      to: query.to,
    });
    return Response.json(transactions);
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request) {
  try {
    const body = await readJsonBody(request);
    if (body === null) return jsonError(400, 'Некорректный JSON в теле запроса');

    const error = validateTransaction(body);
    if (error) return jsonError(400, error);

    const created = transactionModel.create(toRecord(body));
    return Response.json(created, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
