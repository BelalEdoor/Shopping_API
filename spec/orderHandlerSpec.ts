import request from 'supertest';
import app from '../src/server';
import { resetTables } from './helpers/db_helper';

describe('orders handlers', ()=> {
  beforeAll(async ()=> { await resetTables(); });

  it('registers user, creates product and posts order via API', async ()=> {
    const reg = await request(app).post('/auth/register').send({email:'api@test.com', password:'pass', name:'API'});
    expect(reg.status).toBe(200);
    const token = reg.body.token;
    expect(token).toBeDefined();

    const prod = await request(app).post('/products').set('Authorization', `Bearer ${token}`).send({name:'APIP', price:3.5, qty:10});
    expect(prod.status).toBe(200);
    const product = prod.body;

    const orderResp = await request(app).post('/orders').set('Authorization', `Bearer ${token}`).send({
      user_id: reg.body.user.id,
      items: [{product_id: product.id, quantity:2, unit_price: product.price}]
    });
    expect([200,201]).toContain(orderResp.status);
    expect(orderResp.body.items.length).toBeGreaterThan(0);
  }, 25000);
});
