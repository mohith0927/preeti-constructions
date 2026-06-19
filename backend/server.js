import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { testConnection } from './config/db.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'
import authRoutes from './routes/authRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import inquiryRoutes from './routes/inquiryRoutes.js'
import projectRoutes from './routes/projectRoutes.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT || 5000)

app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'PREETI CONSTRUCTIONS API' })
})

app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.use(notFound)
app.use(errorHandler)

async function startServer() {
  try {
    await testConnection()
    app.listen(port, () => {
      console.log(`PREETI CONSTRUCTIONS API running on http://localhost:${port}`)
    })
  } catch (error) {
    console.error('Unable to start server. Check MySQL connection and .env settings.')
    console.error(error.message)
    process.exit(1)
  }
}

startServer()
