import { pool } from '../config/db.js'

export async function getDashboardStats(req, res, next) {
  try {
    const [[projectCounts]] = await pool.execute(`
      SELECT
        COUNT(*) AS totalProjects,
        SUM(CASE WHEN LOWER(status) = 'completed' OR progress >= 100 THEN 1 ELSE 0 END) AS completedProjects,
        SUM(CASE WHEN LOWER(status) != 'completed' AND progress < 100 THEN 1 ELSE 0 END) AS ongoingProjects
      FROM projects
    `)
    const [[clientCounts]] = await pool.execute('SELECT COUNT(DISTINCT email) AS clientCount FROM inquiries')
    const [[inquiryCounts]] = await pool.execute('SELECT COUNT(*) AS totalInquiries FROM inquiries')
    const [recentActivity] = await pool.execute(`
      SELECT 'Project' AS type, title AS title, status AS status, created_at
      FROM projects
      UNION ALL
      SELECT 'Inquiry' AS type, CONCAT(name, ' - ', source) AS title, status AS status, created_at
      FROM inquiries
      ORDER BY created_at DESC
      LIMIT 8
    `)

    res.json({
      stats: {
        totalProjects: Number(projectCounts.totalProjects || 0),
        completedProjects: Number(projectCounts.completedProjects || 0),
        ongoingProjects: Number(projectCounts.ongoingProjects || 0),
        clientCount: Number(clientCounts.clientCount || 0),
        totalInquiries: Number(inquiryCounts.totalInquiries || 0),
        recentActivity,
      },
    })
  } catch (error) {
    next(error)
  }
}
