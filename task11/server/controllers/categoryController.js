import { validateCategory } from '../validators.js';
import { sendServerError } from '../httpErrors.js';

export class CategoryController {
  constructor(categoryModel) {
    this.categoryModel = categoryModel;
  }

  getAll(req, res) {
    try {
      res.json(this.categoryModel.getAll());
    } catch (error) {
      sendServerError(res, error);
    }
  }

  create(req, res) {
    try {
      const body = req.body ?? {};
      const error = validateCategory(body);
      if (error) return res.status(400).json({ error });

      const created = this.categoryModel.create({ name: body.name.trim(), type: body.type });
      res.status(201).json(created);
    } catch (error) {
      sendServerError(res, error);
    }
  }
}
