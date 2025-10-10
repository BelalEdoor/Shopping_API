import db from '../../src/db';
export async function resetTables() {
  await db.query('DELETE FROM order_products');
  await db.query('DELETE FROM orders');
  await db.query('DELETE FROM products');
  await db.query('DELETE FROM users');
}
