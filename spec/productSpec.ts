import { createProduct, listProducts } from '../src/models/product';
describe('product model', ()=> {
  it('creates a product', async ()=> {
    const p = await createProduct({name:'Widget', price:9.99, qty:10});
    expect(p.name).toBe('Widget');
    const all = await listProducts();
    expect(all.length).toBeGreaterThan(0);
  }, 10000);
});
