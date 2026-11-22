import { Router } from 'express';

export function createCategoryRouter(controller) {
  const router = Router();
  router.get('/', (req, res) => controller.getAll(req, res));
  router.post('/', (req, res) => controller.create(req, res));
  return router;
}
