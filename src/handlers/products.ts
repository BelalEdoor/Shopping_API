import express from 'express';
import * as productModel from '../models/product';
import { authRequired } from './_middleware';
const router = express.Router();

router.get('/', async (_req, res) => {
  const p = await productModel.listProducts();
  res.json(p);
});

router.get('/popular', async (_req, res) => {
  const p = await productModel.topPopular(5);
  res.json(p);
});

router.get('/:id', async (req, res) => {
  const p = await productModel.getProduct(parseInt(req.params.id,10));
  if (!p) return res.status(404).json({error:'not found'});
  res.json(p);
});

router.post('/', authRequired, async (req, res) => {
  const p = await productModel.createProduct(req.body);
  res.json(p);
});

router.put('/:id', authRequired, async (req, res) => {
  const p = await productModel.updateProduct(parseInt(req.params.id,10), req.body);
  res.json(p);
});

router.delete('/:id', authRequired, async (req, res) => {
  await productModel.deleteProduct(parseInt(req.params.id,10));
  res.json({ok:true});
});

export default router;
