import db from '../db';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

export type User = {
  id?: number;
  email: string;
  password?: string;
  name?: string;
  created_at?: string;
};

// إنشاء مستخدم جديد
export async function createUser(u: User) {
  const hash = await bcrypt.hash(u.password || '', SALT_ROUNDS);
  const result = await db.query(
    'INSERT INTO users (email, password, name) VALUES ($1,$2,$3) RETURNING id, email, name, created_at',
    [u.email, hash, u.name || null]
  );
  return result.rows[0];
}

// تسجيل الدخول / التحقق من البريد وكلمة السر
export async function authenticate(email: string, password: string) {
  const res = await db.query('SELECT id, email, password, name FROM users WHERE email=$1', [email]);
  if (res.rowCount === 0) return null;
  const user = res.rows[0];
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return null;
  delete user.password;
  return user;
}

// جلب مستخدم حسب id
export async function getUserById(id: number) {
  const res = await db.query('SELECT id, email, name, created_at FROM users WHERE id=$1', [id]);
  return res.rows[0];
}

// جلب كل المستخدمين
export async function listUsers() {
  const res = await db.query('SELECT id, email, name, created_at FROM users ORDER BY id');
  return res.rows;
}

// تحديث مستخدم
export async function updateUser(id: number, data: Partial<User>) {
  const { name, email, password } = data;
  let hash;
  if (password) {
    hash = await bcrypt.hash(password, SALT_ROUNDS);
  }

  const result = await db.query(
    'UPDATE users SET name=COALESCE($1,name), email=COALESCE($2,email), password=COALESCE($3,password) WHERE id=$4 RETURNING id, email, name, created_at',
    [name || null, email || null, hash || null, id]
  );
  return result.rows[0];
}

// حذف مستخدم
export async function deleteUser(id: number) {
  await db.query('DELETE FROM users WHERE id=$1', [id]);
  return true;
}
  