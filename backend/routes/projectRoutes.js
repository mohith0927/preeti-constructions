import express from 'express'
import {
  addProject,
  editProgress,
  editProject,
  getProject,
  listProjects,
  removeProject,
  uploadProjectPhoto,
} from '../controllers/projectController.js'
import { requireAuth } from '../middleware/authMiddleware.js'
import { uploadProjectImage } from '../middleware/uploadMiddleware.js'

const router = express.Router()

router.get('/', listProjects)
router.get('/:id', getProject)
router.post('/upload', requireAuth, uploadProjectImage.single('image'), uploadProjectPhoto)
router.post('/', requireAuth, addProject)
router.put('/:id', requireAuth, editProject)
router.patch('/:id/progress', requireAuth, editProgress)
router.delete('/:id', requireAuth, removeProject)

export default router
