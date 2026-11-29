// CONTROLLER: GET, PUT и DELETE /api/transactions/:id
import * as transactionModel from '../../../../lib/models/transactionModel.js';
import { validateTransaction, parseId } from '../../../../lib/validators.js';
import { jsonError, serverError, readJsonBody, toRecord } from '../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// В новых версиях Next.js params — это Promise, поэтому await.
async function readId(context) {
  const { id } = await context.params;
  return parseId(id);
}

export async function GET(request, context) {
  try {
    const id = await readId(context);
    const transaction = id === null ? undefined : transactionModel.getById(id);
    if (!transaction) return jsonError(404, 'Операция не найдена');

    return Response.json(transaction);
  } catch (error) {
    return serverError(error);
  }
}

export async function PUT(request, context) {
  try {
    const id = await readId(context);
    if (id === null || !transactionModel.getById(id)) {
      return jsonError(404, 'Операция не найдена');
    }

    const body = await readJsonBody(request);
    if (body === null) return jsonError(400, 'Некорректный JSON в теле запроса');

    const error = validateTransaction(body);
    if (error) return jsonError(400, error);

    return Response.json(transactionModel.update(id, toRecord(body)));
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request, context) {
  try {
    const id = await readId(context);
    if (id === null || !transactionModel.remove(id)) {
      return jsonError(404, 'Операция не найдена');
    }
    return Response.json({ deleted: id });
  } catch (error) {
    return serverError(error);
  }
}
