import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { FiCheckCircle, FiInbox, FiRefreshCw, FiSearch, FiTrash2 } from 'react-icons/fi'
import { Navigate } from 'react-router-dom'
import AdminLayout from '../components/AdminLayout'
import AnimatedCounter from '../components/AnimatedCounter'
import Spinner from '../components/Spinner'
import { deleteInquiry, fetchInquiries, updateInquiryStatus } from '../services/api'

const inquiryStatuses = ['New', 'In Progress', 'Completed']

function AdminInquiries() {
  const [admin, setAdmin] = useState(() => JSON.parse(localStorage.getItem('preeti_admin') || 'null'))
  const [inquiries, setInquiries] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const token = localStorage.getItem('preeti_admin_token')

  const groupedCount = useMemo(() => ({
    total: inquiries.length,
    newItems: inquiries.filter((inquiry) => inquiry.status === 'New').length,
    inProgress: inquiries.filter((inquiry) => inquiry.status === 'In Progress').length,
    completed: inquiries.filter((inquiry) => inquiry.status === 'Completed').length,
  }), [inquiries])

  const filteredInquiries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return inquiries

    return inquiries.filter((inquiry) => [
      inquiry.name,
      inquiry.email,
      inquiry.phone,
    ].some((value) => String(value || '').toLowerCase().includes(query)))
  }, [inquiries, searchQuery])

  async function loadInquiries(showLoader = false) {
    if (showLoader) setIsLoading(true)
    try {
      setInquiries(await fetchInquiries())
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load inquiries.')
    } finally {
      if (showLoader) setIsLoading(false)
    }
  }

  useEffect(() => {
    async function loadInitialInquiries() {
      if (token) {
        await loadInquiries(true)
      }
    }

    loadInitialInquiries()
  }, [token])

  const handleLogout = () => {
    localStorage.removeItem('preeti_admin_token')
    localStorage.removeItem('preeti_admin')
    setAdmin(null)
    toast.success('Logged out.')
  }

  const handleStatusChange = async (inquiryId, nextStatus) => {
    try {
      await updateInquiryStatus(inquiryId, nextStatus)
      await loadInquiries()
      toast.success(`Inquiry marked as ${nextStatus}.`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update inquiry status.')
    }
  }

  const handleDelete = async (inquiryId) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return

    try {
      await deleteInquiry(inquiryId)
      await loadInquiries()
      toast.success('Inquiry deleted successfully.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete inquiry.')
    }
  }

  if (!token || !admin) {
    return <Navigate to="/admin" replace />
  }

  if (isLoading) {
    return (
      <AdminLayout admin={admin} onLogout={handleLogout}>
        <div className="admin-loading-state">
          <Spinner />
          <p>Loading inquiries...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout admin={admin} onLogout={handleLogout}>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Client Inquiries</h1>
          <p className="admin-page-subtitle">Review contact submissions, quotation requests, and track inquiry status.</p>
        </div>
      </div>

      <div className="admin-stat-grid">
        {[
          { label: 'Total Inquiries', value: groupedCount.total, icon: <FiInbox /> },
          { label: 'New', value: groupedCount.newItems, icon: <FiInbox /> },
          { label: 'In Progress', value: groupedCount.inProgress, icon: <FiRefreshCw /> },
          { label: 'Completed', value: groupedCount.completed, icon: <FiCheckCircle /> },
        ].map((item) => (
          <article className="admin-stat-card" key={item.label}>
            <div className="admin-stat-icon">
              {item.icon}
            </div>
            <div className="admin-stat-content">
              <span>{item.label}</span>
              <strong><AnimatedCounter value={item.value} suffix="" /></strong>
            </div>
          </article>
        ))}
      </div>

      <div className="admin-table-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Inquiry Management</h2>
            <p>Manage and respond to client requests</p>
          </div>
          <button className="btn btn-outline admin-refresh-btn" type="button" onClick={() => loadInquiries(true)}>
            <FiRefreshCw /> Refresh
          </button>
        </div>
        
        <div className="admin-filter-row">
          <div className="admin-search-box full-width">
            <FiSearch />
            <input type="search" placeholder="Search inquiries by name, email, or phone..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
          </div>
        </div>

        <div className="admin-inquiry-grid">
          {filteredInquiries.length === 0 ? (
            <p className="admin-empty-state">No inquiries found matching your search.</p>
          ) : (
            filteredInquiries.map((inquiry) => (
              <article className="admin-inquiry-card" key={inquiry.id}>
                <div className="inquiry-card-header">
                  <span className="inquiry-source">{inquiry.source}</span>
                  <span className={`admin-status-badge badge-${(inquiry.status || 'New').toLowerCase().replace(/\s+/g, '-')}`}>
                    {inquiry.status || 'New'}
                  </span>
                </div>
                
                <h3>{inquiry.name}</h3>
                
                <div className="inquiry-contact-info">
                  <a href={`mailto:${inquiry.email}`} className="inquiry-link">{inquiry.email}</a>
                  {inquiry.phone && <a href={`tel:${inquiry.phone}`} className="inquiry-link">{inquiry.phone}</a>}
                </div>
                
                <div className="inquiry-date">
                  <small>Submitted: {new Date(inquiry.created_at).toLocaleString()}</small>
                </div>
                
                <div className="inquiry-message">
                  <p>{inquiry.message}</p>
                </div>
                
                <div className="inquiry-actions-bottom">
                  <select 
                    value={inquiry.status || 'New'} 
                    onChange={(event) => handleStatusChange(inquiry.id, event.target.value)}
                    className="admin-select-sm"
                  >
                    {inquiryStatuses.map((item) => <option key={item}>{item}</option>)}
                  </select>
                  
                  <div className="action-buttons">
                    <button type="button" className="btn-success-icon" onClick={() => handleStatusChange(inquiry.id, 'Completed')} title="Mark Completed">
                      <FiCheckCircle />
                    </button>
                    <button type="button" className="btn-danger-icon" onClick={() => handleDelete(inquiry.id)} title="Delete Inquiry">
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminInquiries
