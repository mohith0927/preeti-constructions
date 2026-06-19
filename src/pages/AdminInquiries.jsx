import { useEffect, useMemo, useState } from 'react'
import { FiLogOut, FiRefreshCw, FiTrash2 } from 'react-icons/fi'
import { Link, Navigate } from 'react-router-dom'
import { deleteInquiry, fetchInquiries, updateInquiryStatus } from '../services/api'

const inquiryStatuses = ['New', 'In Progress', 'Completed']

function AdminInquiries() {
  const [admin, setAdmin] = useState(() => JSON.parse(localStorage.getItem('preeti_admin') || 'null'))
  const [inquiries, setInquiries] = useState([])
  const [status, setStatus] = useState('')
  const token = localStorage.getItem('preeti_admin_token')

  const groupedCount = useMemo(() => ({
    total: inquiries.length,
    newItems: inquiries.filter((inquiry) => inquiry.status === 'New').length,
    inProgress: inquiries.filter((inquiry) => inquiry.status === 'In Progress').length,
    completed: inquiries.filter((inquiry) => inquiry.status === 'Completed').length,
  }), [inquiries])

  async function loadInquiries() {
    try {
      setInquiries(await fetchInquiries())
      setStatus('')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to load inquiries.')
    }
  }

  useEffect(() => {
    async function loadInitialInquiries() {
      if (token) {
        await loadInquiries()
      }
    }

    loadInitialInquiries()
  }, [token])

  const handleLogout = () => {
    localStorage.removeItem('preeti_admin_token')
    localStorage.removeItem('preeti_admin')
    setAdmin(null)
  }

  const handleStatusChange = async (inquiryId, nextStatus) => {
    try {
      await updateInquiryStatus(inquiryId, nextStatus)
      await loadInquiries()
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to update inquiry status.')
    }
  }

  const handleDelete = async (inquiryId) => {
    if (!window.confirm('Delete this inquiry?')) return

    try {
      await deleteInquiry(inquiryId)
      await loadInquiries()
      setStatus('Inquiry deleted successfully.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to delete inquiry.')
    }
  }

  if (!token || !admin) {
    return <Navigate to="/admin" replace />
  }

  return (
    <>
      <section className="page-hero blueprint-bg admin-hero">
        <div className="container admin-hero-inner">
          <div>
            <span className="eyebrow">Admin Inquiries</span>
            <h1>Client inquiry command center.</h1>
            <p>Review contact submissions, quotation requests, and inquiry status without changing the existing workflow.</p>
          </div>
          <div className="admin-action-row">
            <Link className="btn btn-outline" to="/admin">Dashboard</Link>
            <button className="btn btn-outline" type="button" onClick={handleLogout}><FiLogOut /> Logout</button>
          </div>
        </div>
      </section>

      <section className="section admin-section">
        <div className="container admin-layout">
          <div className="admin-stat-grid">
            {[
              { label: 'Total Inquiries', value: groupedCount.total },
              { label: 'New', value: groupedCount.newItems },
              { label: 'In Progress', value: groupedCount.inProgress },
              { label: 'Completed', value: groupedCount.completed },
            ].map((item) => (
              <article className="premium-stat-card admin-stat-card" key={item.label}>
                <span>Status</span>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>

          <div className="admin-table-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">Inquiry Management</span>
                <h2>Contact and quotation requests</h2>
              </div>
              <button className="btn btn-gold" type="button" onClick={loadInquiries}><FiRefreshCw /> Refresh</button>
            </div>
            {status && <p className="form-status">{status}</p>}
            <div className="inquiry-admin-grid">
              {inquiries.map((inquiry) => (
                <article className="inquiry-admin-card" key={inquiry.id}>
                  <span>{inquiry.source}</span>
                  <h3>{inquiry.name}</h3>
                  <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                  {inquiry.phone && <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>}
                  <label>Status
                    <select value={inquiry.status || 'New'} onChange={(event) => handleStatusChange(inquiry.id, event.target.value)}>
                      {inquiryStatuses.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                  <p>{inquiry.message}</p>
                  <small>{new Date(inquiry.created_at).toLocaleString()}</small>
                  <button className="text-action danger-action" type="button" onClick={() => handleDelete(inquiry.id)}>
                    <FiTrash2 /> Delete Inquiry
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AdminInquiries
