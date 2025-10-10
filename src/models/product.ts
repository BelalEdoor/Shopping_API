import db from '../db';
export type Product = {
  id?: number;
  name: string;
  description?: string;
  price: number;
  qty?: number;
  created_at?: string;
};

export async function createProduct(p: Product) {
  const res = await db.query(
    'INSERT INTO products (name, description, price, qty) VALUES ($1,$2,$3,$4) RETURNING *',
    [p.name, p.description || null, p.price, p.qty || 0]
  );
  return res.rows[0];
}

export async function listProducts() {
  const res = await db.query('SELECT * FROM products ORDER BY id');
  return res.rows;
}

export async function getProduct(id: number) {
  const res = await db.query('SELECT * FROM products WHERE id=$1', [id]);
  return res.rows[0];
}

export async function updateProduct(id: number, p: Partial<Product>) {
  const res = await db.query(
    'UPDATE products SET name=COALESCE($1,name), description=COALESCE($2,description), price=COALESCE($3,price), qty=COALESCE($4,qty) WHERE id=$5 RETURNING *',
    [p.name, p.description, p.price, p.qty, id]
  );
  return res.rows[0];
}

export async function deleteProduct(id: number) {
  await db.query('DELETE FROM products WHERE id=$1', [id]);
  return true;
}

export async function topPopular(limit = 5) {
  const res = await db.query(
    `SELECT p.*, SUM(op.quantity) as sold_count
     FROM products p
     JOIN order_products op ON op.product_id = p.id
     GROUP BY p.id
     ORDER BY sold_count DESC
     LIMIT $1`, [limit]
  );
  return res.rows;
}
