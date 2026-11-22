import express from 'express';
import cors from 'cors';
import { CategoryModel } from './models/categoryModel.js';
import { TransactionModel } from './models/transactionModel.js';
import { CategoryController } from './controllers/categoryController.js';
import { TransactionController } from './controllers/transactionController.js';
import { createCategoryRouter } from './routes/categoryRoutes.js';
import { createTransactionRouter } from './routes/transactionRoutes.js';

export function createApp(db) {
  const categoryModel = new CategoryModel(db);
  const transactionModel = new TransactionModel(db);

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use('/categories', createCategoryRouter(new CategoryController(categoryModel)));
  app.use(
    '/transactions',
    createTransactionRouter(new TransactionController(transactionModel, categoryModel))
  );

  app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
  });

  app.use((err, req, res, next) => {
    if (err.status === 400) {
      return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
    }
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  });

  return app;
}
