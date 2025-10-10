import db from '../db';
export type Order = {
  id?: number;
  user_id: number;
  status?: string;
  total?: number;
  created_at?: string;
};

export async function createOrder(o: Order, items: {product_id:number, quantity:number, unit_price:number}[]) {
  const client = await (db as any).pool.connect();
  try {
    await client.query('BEGIN');
    const r = await client.query(
      'INSERT INTO orders (user_id, status, total) VALUES ($1,$2,$3) RETURNING *',
      [o.user_id, o.status || 'pending', o.total || 0]
    );
    const order = r.rows[0];
    for (const it of items) {
      await client.query(
        'INSERT INTO order_products (order_id, product_id, quantity, unit_price) VALUES ($1,$2,$3,$4)',
        [order.id, it.product_id, it.quantity, it.unit_price]
      );
      // optionally decrease product qty
      await client.query(
        'UPDATE products SET qty = GREATEST(qty - $1, 0) WHERE id=$2',
        [it.quantity, it.product_id]
      );
    }
    await client.query('COMMIT');
    return await getOrder(order.id);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export async function getOrder(id:number) {
  const res = await db.query('SELECT * FROM orders WHERE id=$1', [id]);
  if (res.rowCount===0) return null;
  const order = res.rows[0];
  const items = await db.query('SELECT op.*, p.name FROM order_products op JOIN products p ON p.id=op.product_id WHERE op.order_id=$1', [id]);
  return {...order, items: items.rows};
}

export async function listOrders() {
  const res = await db.query('SELECT * FROM orders ORDER BY id');
  return res.rows;
}

export async function updateOrderStatus(id:number, status:string) {
  const res = await db.query('UPDATE orders SET status=$1 WHERE id=$2 RETURNING *', [status, id]);
  return res.rows[0];
}

export async function deleteOrder(id:number) {
  await db.query('DELETE FROM orders WHERE id=$1', [id]);
  return true;
}
