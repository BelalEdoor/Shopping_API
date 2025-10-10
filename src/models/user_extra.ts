// small extension for updating user and purchases
import db from '../db';
export async function updateUser(id:number, data:any) {
  const res = await db.query('UPDATE users SET name=COALESCE($1,name) WHERE id=$2 RETURNING id, email, name', [data.name, id]);
  return res.rows[0];
}
export async function recentPurchases(user_id:number, limit=5) {
  const res = await db.query(
    `SELECT o.id, o.total, o.created_at, json_agg(json_build_object('product_id',op.product_id,'quantity',op.quantity,'unit_price',op.unit_price,'name',p.name)) as items
     FROM orders o
     JOIN order_products op ON op.order_id=o.id
     JOIN products p ON p.id=op.product_id
     WHERE o.user_id=$1
     GROUP BY o.id
     ORDER BY o.created_at DESC
     LIMIT $2`, [user_id, limit]
  );
  return res.rows;
}
