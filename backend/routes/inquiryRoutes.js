import express from 'express'
import { editInquiryStatus, listInquiries, removeInquiry, submitInquiry } from '../controllers/inquiryController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', submitInquiry)
router.get('/', requireAuth, listInquiries)
router.patch('/:id/status', requireAuth, editInquiryStatus)
router.delete('/:id', requireAuth, removeInquiry)

export default router
