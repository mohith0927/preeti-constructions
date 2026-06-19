import { pool } from '../config/db.js'

export async function createInquiry({ name, email, phone, message, source }) {
  const [result] = await pool.execute(
    `INSERT INTO inquiries (name, email, phone, message, source, status)
     VALUES (:name, :email, :phone, :message, :source, 'New')`,
    { name, email, phone, message, source },
  )
  return getInquiryById(result.insertId)
}

export async function getInquiryById(id) {
  const [rows] = await pool.execute(
    `SELECT id, name, email, phone, message, source, status, created_at
     FROM inquiries
     WHERE id = :id
     LIMIT 1`,
    { id },
  )
  return rows[0] || null
}

export async function getAllInquiries() {
  const [rows] = await pool.execute(
    `SELECT id, name, email, phone, message, source, status, created_at
     FROM inquiries
     ORDER BY created_at DESC, id DESC`,
  )
  return rows
}

export async function updateInquiryStatus(id, status) {
  await pool.execute('UPDATE inquiries SET status = :status WHERE id = :id', { id, status })
  return getInquiryById(id)
}

export async function deleteInquiry(id) {
  const [result] = await pool.execute('DELETE FROM inquiries WHERE id = :id', { id })
  return result.affectedRows > 0
}
