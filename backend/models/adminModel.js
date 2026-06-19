import { pool } from '../config/db.js'

export async function findAdminByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password_hash, created_at FROM admins WHERE email = :email LIMIT 1',
    { email },
  )
  return rows[0] || null
}

export async function createAdmin({ name, email, passwordHash }) {
  const [result] = await pool.execute(
    'INSERT INTO admins (name, email, password_hash) VALUES (:name, :email, :passwordHash)',
    { name, email, passwordHash },
  )
  return result.insertId
}
