import { createInquiry, deleteInquiry, getAllInquiries, updateInquiryStatus } from '../models/inquiryModel.js'

const allowedStatuses = ['New', 'In Progress', 'Completed']

export async function submitInquiry(req, res, next) {
  try {
    const inquiry = {
      name: req.body.name?.trim(),
      email: req.body.email?.trim(),
      phone: req.body.phone?.trim() || '',
      message: req.body.message?.trim(),
      source: req.body.source?.trim() || 'Website',
    }

    if (!inquiry.name || !inquiry.email || !inquiry.message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' })
    }

    res.status(201).json({
      message: 'Inquiry submitted successfully.',
      inquiry: await createInquiry(inquiry),
    })
  } catch (error) {
    next(error)
  }
}

export async function listInquiries(req, res, next) {
  try {
    res.json({ inquiries: await getAllInquiries() })
  } catch (error) {
    next(error)
  }
}

export async function editInquiryStatus(req, res, next) {
  try {
    const status = req.body.status?.trim()

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Inquiry status must be New, In Progress, or Completed.' })
    }

    const inquiry = await updateInquiryStatus(req.params.id, status)

    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found.' })
    }

    res.json({ inquiry })
  } catch (error) {
    next(error)
  }
}

export async function removeInquiry(req, res, next) {
  try {
    const deleted = await deleteInquiry(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: 'Inquiry not found.' })
    }

    res.json({ message: 'Inquiry deleted successfully.' })
  } catch (error) {
    next(error)
  }
}
