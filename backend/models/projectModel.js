import { pool } from '../config/db.js'

const projectSelect = `
  SELECT id, title, category, location, description, progress, image, status, created_at
  FROM projects
`

export async function getAllProjects() {
  const [rows] = await pool.execute(`${projectSelect} ORDER BY created_at DESC, id DESC`)
  return rows
}

export async function getProjectById(id) {
  const [rows] = await pool.execute(`${projectSelect} WHERE id = :id LIMIT 1`, { id })
  return rows[0] || null
}

export async function createProject(project) {
  const [result] = await pool.execute(
    `INSERT INTO projects (title, category, location, description, progress, image, status)
     VALUES (:title, :category, :location, :description, :progress, :image, :status)`,
    project,
  )
  return getProjectById(result.insertId)
}

export async function updateProject(id, project) {
  await pool.execute(
    `UPDATE projects
     SET title = :title,
         category = :category,
         location = :location,
         description = :description,
         progress = :progress,
         image = :image,
         status = :status
     WHERE id = :id`,
    { id, ...project },
  )
  return getProjectById(id)
}

export async function updateProjectProgress(id, progress) {
  await pool.execute('UPDATE projects SET progress = :progress WHERE id = :id', { id, progress })
  return getProjectById(id)
}

export async function deleteProject(id) {
  const [result] = await pool.execute('DELETE FROM projects WHERE id = :id', { id })
  return result.affectedRows > 0
}
