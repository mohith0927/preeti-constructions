import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import { pool } from '../config/db.js'
import { createAdmin, findAdminByEmail } from '../models/adminModel.js'

dotenv.config()

const projects = [
  {
    title: 'Underground Irrigation Canal Project - Gajwel',
    category: 'Infrastructure',
    location: 'Gajwel, Telangana',
    description: 'Canal lining, underground flow management, excavation monitoring, and milestone reporting for an irrigation network.',
    progress: 72,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    status: 'Ongoing',
  },
  {
    title: 'Commercial Building Construction - Hyderabad',
    category: 'Civil Construction',
    location: 'Hyderabad, Telangana',
    description: 'Multi-floor commercial structure with digital quality checks, procurement tracking, and weekly client progress reviews.',
    progress: 38,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    status: 'Planning',
  },
  {
    title: 'Industrial Mechanical Works - Telangana',
    category: 'Mechanical Works',
    location: 'Telangana',
    description: 'Fabrication, equipment alignment, plant maintenance workflows, and safety-first progress management.',
    progress: 64,
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80',
    status: 'Ongoing',
  },
  {
    title: 'Government Road Utility Upgrade',
    category: 'Government Projects',
    location: 'Siddipet, Telangana',
    description: 'Public infrastructure coordination with transparent stage approvals and handover documentation.',
    progress: 100,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    status: 'Completed',
  },
]

async function seed() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@preeticonstructions.com'
  const existingAdmin = await findAdminByEmail(adminEmail)

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 12)
    await createAdmin({
      name: process.env.ADMIN_NAME || 'Admin',
      email: adminEmail,
      passwordHash,
    })
  }

  for (const project of projects) {
    await pool.execute(
      `INSERT INTO projects (title, category, location, description, progress, image, status)
       SELECT :title, :category, :location, :description, :progress, :image, :status
       WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = :title)`,
      project,
    )
  }

  await pool.execute(
    `INSERT INTO inquiries (name, email, phone, message, source, status)
     SELECT 'Sample Client', 'client@example.com', '+91 90000 00000',
            'We need a monitored civil construction estimate for a commercial site.',
            'Seed Data', 'New'
     WHERE NOT EXISTS (SELECT 1 FROM inquiries WHERE email = 'client@example.com')`,
  )

  await pool.end()
  console.log('Database seed completed.')
}

seed().catch(async (error) => {
  console.error(error.message || error)
  await pool.end()
  process.exit(1)
})
