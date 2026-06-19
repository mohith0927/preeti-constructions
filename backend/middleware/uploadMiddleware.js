import path from 'node:path'
import multer from 'multer'

const storage = multer.diskStorage({
  destination: 'uploads/projects',
  filename: (req, file, callback) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    callback(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`)
  },
})

function fileFilter(req, file, callback) {
  if (!file.mimetype.startsWith('image/')) {
    return callback(new Error('Only image uploads are allowed.'))
  }

  return callback(null, true)
}

export const uploadProjectImage = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
})
