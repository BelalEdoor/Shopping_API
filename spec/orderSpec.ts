import { createProduct } from '../src/models/product';
import * as orderModel from '../src/models/order';
import { resetTables } from './helpers/db_helper';
import { createUser } from '../src/models/user';

describe('order model', ()=> {
  beforeAll(async ()=> {
    await resetTables();
  });
  it('creates and retrieves an order', async ()=> {
    const u = await createUser({email:'o@test.com', password:'pass', name:'O'});
    const p = await createProduct({name:'Item1', price:5.0, qty:100});
    const o = await orderModel.createOrder({user_id: u.id, total:5.0}, [{product_id: p.id, quantity:1, unit_price:5.0}]);
    expect(o).toBeDefined();
    expect(o.items.length).toBeGreaterThan(0);
    const fetched = await orderModel.getOrder(o.id);
    expect(fetched).not.toBeNull();
    expect(fetched.items[0].product_id).toBe(p.id);
  }, 20000);

  it('lists orders and updates status', async ()=> {
    const list = await orderModel.listOrders();
    expect(list.length).toBeGreaterThan(0);
    const first = list[0];
    const updated = await orderModel.updateOrderStatus(first.id, 'shipped');
    expect(updated.status).toBe('shipped');
    const del = await orderModel.deleteOrder(first.id);
    expect(del).toBeTrue();
  }, 20000);
});
