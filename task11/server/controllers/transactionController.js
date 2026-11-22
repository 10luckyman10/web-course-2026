import { validateTransaction, validateFilters } from '../validators.js';
import { sendServerError } from '../httpErrors.js';

function toRecord(body) {
  return {
    amount: Number(body.amount),
    category_id: Number(body.category_id),
    date: body.date,
    comment: body.comment ?? '',
  };
}

export class TransactionController {
  constructor(transactionModel, categoryModel) {
    this.transactionModel = transactionModel;
    this.categoryModel = categoryModel;
  }

  getAll(req, res) {
    try {
      const query = req.query;
      const error = validateFilters(query);
      if (error) return res.status(400).json({ error });

      const transactions = this.transactionModel.getAll({
        categoryId: query.category_id,
        type: query.type,
        from: query.from,
        to: query.to,
      });
      res.json(transactions);
    } catch (error) {
      sendServerError(res, error);
    }
  }

  create(req, res) {
    try {
      const body = req.body ?? {};
      const error = validateTransaction(body, this.categoryModel);
      if (error) return res.status(400).json({ error });

      const created = this.transactionModel.create(toRecord(body));
      res.status(201).json(created);
    } catch (error) {
      sendServerError(res, error);
    }
  }

  update(req, res) {
    try {
      const id = Number(req.params.id);
      if (!this.transactionModel.getById(id)) {
        return res.status(404).json({ error: 'Операция не найдена' });
      }

      const body = req.body ?? {};
      const error = validateTransaction(body, this.categoryModel);
      if (error) return res.status(400).json({ error });

      res.json(this.transactionModel.update(id, toRecord(body)));
    } catch (error) {
      sendServerError(res, error);
    }
  }

  remove(req, res) {
    try {
      const id = Number(req.params.id);
      if (!this.transactionModel.delete(id)) {
        return res.status(404).json({ error: 'Операция не найдена' });
      }
      res.json({ deleted: id });
    } catch (error) {
      sendServerError(res, error);
    }
  }
}
