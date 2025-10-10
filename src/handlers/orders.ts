import express from 'express';
import * as orderModel from '../models/order';
import { authRequired } from './_middleware';
const router = express.Router();

router.get('/', authRequired, async (_req, res) => {
  const list = await orderModel.listOrders();
  res.json(list);
});

router.get('/:id', authRequired, async (req, res) => {
  const o = await orderModel.getOrder(parseInt(req.params.id,10));
  if (!o) return res.status(404).json({error:'not found'});
  res.json(o);
});

router.post('/', authRequired, async (req, res) => {
  try {
    const { user_id, items } = req.body;
    if (!user_id || !items || !Array.isArray(items) || items.length===0) {
      return res.status(400).json({error:'invalid payload'});
    }
    // calculate total if not provided
    const total = items.reduce((s:any,i:any)=> s + (i.unit_price * i.quantity), 0);
    const o = await orderModel.createOrder({user_id, total}, items);
    res.status(201).json(o);
  } catch (err:any) {
    res.status(400).json({error: err.message});
  }
});

router.put('/:id', authRequired, async (req, res) => {
  const o = await orderModel.updateOrderStatus(parseInt(req.params.id,10), req.body.status);
  res.json(o);
});

router.delete('/:id', authRequired, async (req, res) => {
  await orderModel.deleteOrder(parseInt(req.params.id,10));
  res.json({ok:true});
});

export default router;
