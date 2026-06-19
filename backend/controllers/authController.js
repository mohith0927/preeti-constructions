import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { findAdminByEmail } from '../models/adminModel.js'

function signToken(admin) {
  return jwt.sign(
    { id: admin.id, email: admin.email, name: admin.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
  )
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const admin = await findAdminByEmail(email)
    const isMatch = admin ? await bcrypt.compare(password, admin.password_hash) : false

    if (!admin || !isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials.' })
    }

    res.json({
      token: signToken(admin),
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
      },
    })
  } catch (error) {
    next(error)
  }
}

export function me(req, res) {
  res.json({ admin: req.admin })
}
