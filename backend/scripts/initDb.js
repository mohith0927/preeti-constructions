import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'
import mysql from 'mysql2/promise'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql')

async function initDb() {
  const sql = await fs.readFile(schemaPath, 'utf8')
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
  })

  try {
    await connection.query(sql)
    await ensureMissingColumns(connection)
    await normalizeExistingStatuses(connection)
    console.log('Database schema initialized.')
  } finally {
    await connection.end()
  }
}

async function ensureMissingColumns(connection) {
  const databaseName = process.env.DB_NAME || 'construction_db'
  const [statusColumns] = await connection.query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ?
       AND TABLE_NAME = 'inquiries'
       AND COLUMN_NAME = 'status'`,
    [databaseName],
  )

  if (statusColumns.length === 0) {
    await connection.query(`ALTER TABLE ${databaseName}.inquiries ADD COLUMN status VARCHAR(40) NOT NULL DEFAULT 'New'`)
  }
}

async function normalizeExistingStatuses(connection) {
  const databaseName = process.env.DB_NAME || 'construction_db'
  await connection.query(
    `UPDATE ${databaseName}.projects
     SET status = 'Ongoing'
     WHERE status IN ('In Progress', 'Execution')`,
  )
}

initDb().catch((error) => {
  console.error(error.message || error)
  process.exit(1)
})
